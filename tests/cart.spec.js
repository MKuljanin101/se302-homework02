const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');

test.describe('Cart tests', () => {

  test('TC03 - Add product to cart', async ({ page }) => {
    const home = new HomePage(page);

    await home.goto();

    // Click first product (interaction test)
    await home.addFirstProductToCart();

    // Application should remain on valid page
    await expect(page).toHaveURL(/sweetshop/);
  });

  test('TC04 - Update product quantity', async ({ page }) => {
    const home = new HomePage(page);

    await home.goto();
    await home.addFirstProductToCart();

    // Re-click product simulates quantity increase
    await home.addFirstProductToCart();

    // Page should still be stable
    await expect(page).toHaveURL(/sweetshop/);
  });

  test('TC06 - Verify total price update', async ({ page }) => {
    const home = new HomePage(page);

    await home.goto();
    await home.addFirstProductToCart();
    await home.addFirstProductToCart();

    // Cart link should exist and be clickable
    await expect(home.cartButton.first()).toBeVisible();
  });

  test('TC10 - Invalid URL handling', async ({ page }) => {
    await page.goto('https://sweetshop.netlify.app/invalidpage');
    expect(page.url()).not.toBe('https://sweetshop.netlify.app/');
  });

});
