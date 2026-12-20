import { defineConfig, devices } from '@playwright/test';

// SC-010 browser matrix (research R12). Real-device checks are logged manually in design-review.md.
export default defineConfig({
  testDir: 'tests',
  testMatch: ['e2e/**/*.spec.js', 'visual/**/*.spec.js'],
  fullyParallel: true,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:4173', trace: 'retain-on-failure' },
  webServer: {
    command: 'npm run build && npm run preview',
    url: 'http://localhost:4173',
    reuseExistingServer: true,
    timeout: 180_000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], channel: 'chrome' } }, // installed Google Chrome (SC-010 desktop Chrome)
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile-safari', use: { ...devices['iPhone 15'] } },
    { name: 'mobile-chrome', use: { ...devices['Pixel 7'] } },
  ],
});
