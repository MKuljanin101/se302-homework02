const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');

test.describe('Homepage tests', () => {
  test('TC01 - Verify product display', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    const count = await home.products.count();
    expect(count).toBeGreaterThan(0);
  });
});
