import { defineConfig, devices } from '@playwright/test';

// Visual tests: scripts/shots.ts draws each story of the built Storybook once per project (the view) and compares it
// with the committed file snapshots/<storyId>__<view>.png. The view is the project name.
const desktop = devices['Desktop Chrome'].viewport;

export default defineConfig({
  testDir: 'scripts',
  testMatch: 'shots.ts',
  workers: 2,
  snapshotPathTemplate: 'snapshots/{arg}__{projectName}{ext}',
  reporter: 'list',
  expect: { toHaveScreenshot: { animations: 'disabled', caret: 'hide' } },
  use: { browserName: 'chromium' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'phone', use: { ...devices['Desktop Chrome'], viewport: { ...desktop, width: 360 } } },
    { name: 'print', use: { ...devices['Desktop Chrome'], viewport: { ...desktop, width: 794 } } },
  ],
});
