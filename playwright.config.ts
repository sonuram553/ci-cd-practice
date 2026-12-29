import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'e2e',
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: 'http://localhost:4173/ci-cd-practice/', trace: 'on-first-retry' },
  webServer: {
    command: 'npm run preview',
    url: 'http://localhost:4173/ci-cd-practice/',
    reuseExistingServer: !process.env.CI,
  },
});
