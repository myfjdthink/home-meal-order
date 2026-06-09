import { defineConfig, devices } from '@playwright/test';

const customerUrl = process.env.E2E_CUSTOMER_URL ?? 'http://localhost:1420';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  retries: process.env.CI ? 2 : 0,
  reporter: [['list']],
  use: {
    baseURL: customerUrl,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'pnpm dev:customer',
    cwd: '..',
    url: customerUrl,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
