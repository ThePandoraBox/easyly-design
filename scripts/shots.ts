import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import type { AddressInfo } from 'node:net';
import { expect, test, type Page } from '@playwright/test';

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

// The paper tables and the kit's screen tables at phone width: every run of non-space characters is on one line and
// inside its own cell. A picture with a split or a run-out figure is never taken as the reference, so this runs first.
const brokenTokens = (page: Page) =>
  page.evaluate(() => {
    const bad: string[] = [];
    for (const cell of document.querySelectorAll(':is(.doc table,.tbl) :is(th,td)')) {
      const box = cell.getBoundingClientRect();
      const walk = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT);
      for (let node = walk.nextNode(); node; node = walk.nextNode()) {
        for (const m of (node.textContent ?? '').matchAll(/\S+/g)) {
          const range = document.createRange();
          range.setStart(node, m.index);
          range.setEnd(node, m.index + m[0].length);
          const rects = [...range.getClientRects()].filter((r) => r.width > 0);
          if (rects.some((r) => Math.abs(r.top + r.bottom - rects[0].top - rects[0].bottom) > rects[0].height)) bad.push('split ' + m[0]);
          if (rects.some((r) => r.left < box.left - 0.5 || r.right > box.right + 0.5)) bad.push('out of its cell ' + m[0]);
        }
      }
    }
    return bad;
  });

// The computed value of each part with a dark rule of its own, in the shadow root of the one frame: [selector, pseudo-element, property].
const PARTS: [string, string, string][] = [
  ['.tl a', '', 'color'],
  ['.lnk', '', 'color'],
  ['.more u', '', 'color'],
  ['.rbtn.go', '', 'color'],
  ['.snav button.on', '', 'color'],
  ['.tg.on', '::after', 'color'],
  ['.lnk', 'focus', 'outline-color'],
  ['.msgs', '', 'background-image'],
  ['.solo', '', 'background-image'],
  ['.khata', '', 'background-image'],
  ['input', '', 'color-scheme'],
  ['select', '', 'color-scheme'],
];

const readParts = (page: Page, media: 'screen' | 'print', colorScheme: 'light' | 'dark', theme = '') =>
  page.emulateMedia({ media, colorScheme }).then(() =>
    page.evaluate(
      ({ parts, theme }) => {
        const root = document.querySelector('bahi-frame')!.shadowRoot!;
        const em = root.querySelector('.em')!;
        if (theme) em.setAttribute('data-theme', theme);
        else em.removeAttribute('data-theme');
        return parts.map(([selector, pseudo, property]) => {
          const el = root.querySelector<HTMLElement>(selector)!;
          if (pseudo === 'focus') el.focus({ focusVisible: true } as FocusOptions);
          const value = getComputedStyle(el, pseudo.startsWith('::') ? pseudo : null).getPropertyValue(property);
          el.blur();
          return `${selector} ${property}: ${value}`;
        });
      },
      { parts: PARTS, theme },
    ),
  );

// The view is the project of playwright.config.ts: desktop, phone (360 wide) or print (794 wide, print media).
// The file written is snapshots/<storyId>__<view>.png, for the print view snapshots/<storyId>__print.png.
for (const id of ids) {
  test(id, async ({ page }, info) => {
    if (info.project.name === 'print') await page.emulateMedia({ media: 'print' });
    await page.goto(origin + '/iframe.html?id=' + id + '&viewMode=story');
    // The kit hides every screen but a paper when printing, so the element is waited for as attached, not visible.
    await page.waitForSelector('.sb-show-main .em', { state: 'attached' });
    await page.evaluate(() => document.fonts.ready);
    if (info.project.name === 'phone') expect(await brokenTokens(page), 'table at phone width').toEqual([]);
    await expect(page).toHaveScreenshot(id + '.png', { fullPage: true });
    // The stories with no data-theme are drawn a second time, as a dark device draws them.
    if ((id === 'bahi-device--default' || id === 'bahi-device--parts') && info.project.name === 'desktop') {
      const light = await page.screenshot({ fullPage: true });
      await page.emulateMedia({ colorScheme: 'dark' });
      expect((await page.screenshot({ fullPage: true })).equals(light), 'the dark picture equals the light one').toBe(false);
      await expect(page).toHaveScreenshot(['dark', id + '.png'], { fullPage: true });
      if (id === 'bahi-device--parts') {
        const light = await readParts(page, 'screen', 'light');
        const dark = await readParts(page, 'screen', 'dark');
        light.forEach((value, i) => expect(dark[i], 'the same dark as light').not.toBe(value));
        expect(dark, 'the device and data-theme="dark" differ').toEqual(await readParts(page, 'screen', 'light', 'dark'));
        expect(await readParts(page, 'print', 'dark'), 'print takes the device dark').toEqual(await readParts(page, 'print', 'light'));
      }
    }
  });
}
