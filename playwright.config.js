const { devices } = require('@playwright/test');

module.exports = {
  timeout: 60000,
  testDir: 'tests',
  retries: 0,
  use: {
    headless: true,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    }
  ]
};
