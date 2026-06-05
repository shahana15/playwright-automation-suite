import { expect } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
  }

  async getItemCount() {
    return await this.cartItems.count();
  }

  async getItemNames() {
    return await this.page.locator('.inventory_item_name').allTextContents();
  }

  async removeItem(name) {
    const item = this.page.locator('.cart_item', { hasText: name });
    await item.locator('button').click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async expectItemPresent(name) {
    await expect(
      this.page.locator('.inventory_item_name', { hasText: name })
    ).toBeVisible();
  }

  async expectEmpty() {
    await expect(this.cartItems).toHaveCount(0);
  }
}