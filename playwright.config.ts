import { defineConfig, devices } from '@playwright/test';
import path from 'path';

const PORT = 8000;
const baseURL = `http://127.0.0.1:${PORT}`;
// Local convenience: PW_CHANNEL=chrome reuses the installed Google Chrome.
// In CI (or by default) the Playwright-managed chromium is used.
const channel = process.env.PW_CHANNEL;

export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI
    ? [['list'], ['html', { open: 'never' }]]
    : [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        ...(channel ? { channel } : {}),
      },
    },
  ],
  webServer: {
    command: 'node ../../es/ice.js dev',
    cwd: path.resolve(__dirname, 'examples/basic'),
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    stdout: 'pipe',
    stderr: 'pipe',
  },
});
