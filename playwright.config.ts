import { defineConfig } from '@playwright/test';

// Visual tests: scripts/shots.ts draws each story of the built Storybook and compares it with the committed file in snapshots/.
export default defineConfig({
  testDir: 'scripts',
  testMatch: 'shots.ts',
  snapshotPathTemplate: 'snapshots/{arg}{ext}',
  reporter: 'list',
  expect: { toHaveScreenshot: { animations: 'disabled', caret: 'hide' } },
  use: { browserName: 'chromium' },
});
