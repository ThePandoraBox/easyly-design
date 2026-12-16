import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import type { AddressInfo } from 'node:net';
import { expect, test } from '@playwright/test';

// One screenshot per story and view: <storyId>__desktop.png, __phone.png, __print.png in snapshots/.
// The built Storybook (pnpm run build) is served from a small server whose port the system chooses.
const root = path.resolve('storybook-static');
const entries = JSON.parse(fs.readFileSync(path.join(root, 'index.json'), 'utf8')).entries as Record<string, { type: string }>;
const ids = Object.keys(entries).filter((k) => entries[k].type === 'story');
const kinds: Record<string, string> = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };

let server: http.Server;
let origin = '';

test.beforeAll(async () => {
  server = http.createServer((req, res) => {
    const name = decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname);
    const file = path.join(root, path.normalize(name));
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.statusCode = 404;
      res.end();
      return;
    }
    res.setHeader('content-type', kinds[path.extname(file)] ?? 'application/octet-stream');
    res.end(fs.readFileSync(file));
  });
  await new Promise<void>((done) => server.listen(0, 'localhost', done));
  origin = 'http://localhost:' + (server.address() as AddressInfo).port;
});

test.afterAll(() => {
  server.close();
});

const views = ['desktop', 'phone', 'print'] as const;

for (const id of ids) {
  for (const view of views) {
    test(id + ' ' + view, async ({ page }) => {
      const size = page.viewportSize()!;
      if (view === 'phone') await page.setViewportSize({ width: 360, height: size.height });
      if (view === 'print') {
        await page.setViewportSize({ width: 794, height: size.height });
        await page.emulateMedia({ media: 'print' });
      }
      await page.goto(origin + '/iframe.html?id=' + id + '&viewMode=story');
      await page.waitForSelector('.sb-show-main .em');
      await page.evaluate(() => document.fonts.ready);
      await expect(page).toHaveScreenshot(id + '__' + view + '.png', { fullPage: true });
    });
  }
}
