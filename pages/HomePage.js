class HomePage {
  constructor(page) {
    this.page = page;
    this.products = page.locator('.card, .product-card, .product');
    this.cartButton = page.locator('a[href*="basket"], a[href*="cart"], button[aria-label="Cart"], a:has-text("Basket"), a:has-text("Cart"), .cart-icon');
  }

  async goto() {
    await this.page.goto('https://sweetshop.netlify.app/');
    await this.products.first().waitFor({ state: 'visible', timeout: 10000 });
  }

  async addFirstProductToCart() {
    const firstProduct = this.products.first();
    const clickable = firstProduct.locator('button, a').first();
    await clickable.waitFor({ state: 'visible', timeout: 10000 });
    await clickable.click();
  }

  async openCart() {
    try {
      await this.cartButton.first().waitFor({ state: 'visible', timeout: 5000 });
      await this.cartButton.first().click();
      await this.page.waitForLoadState('networkidle');
    } catch (err) {
      await this.page.goto('https://sweetshop.netlify.app/basket');
      await this.page.waitForLoadState('networkidle');
    }
  }
}

module.exports = { HomePage };
