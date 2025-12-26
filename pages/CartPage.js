class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItems = page.locator('.basket-item, .cart-item');
    this.totalPrice = page.locator('.total, #total, .cart-total');
    this.increaseButtons = page.locator('button:has-text("+"), .qty-increase');
    this.decreaseButtons = page.locator('button:has-text("-"), .qty-decrease');
  }
}

module.exports = { CartPage };
