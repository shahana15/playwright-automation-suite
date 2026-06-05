import { expect } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class InventoryPage extends BasePage {
  constructor(page) {
    super(page);
    this.pageTitle = page.locator('.title');
    this.productItems = page.locator('.inventory_item');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartIcon = page.locator('.shopping_cart_link');
  }

  async expectToBeOnPage() {
    await expect(this.page).toHaveURL(/inventory/);
    await expect(this.pageTitle).toHaveText('Products');
  }

  async getProductCount() {
    return await this.productItems.count();
  }

  async getProductNames() {
    return await this.page.locator('.inventory_item_name').allTextContents();
  }

  async getProductPrices() {
    const prices = await this.page.locator('.inventory_item_price').allTextContents();
    return prices.map(p => parseFloat(p.replace('$', '')));
  }

  async addToCartByName(name) {
    const item = this.page.locator('.inventory_item', { hasText: name });
    await item.locator('button').click();
  }

  async removeFromCartByName(name) {
    const item = this.page.locator('.inventory_item', { hasText: name });
    await item.locator('button').click();
  }

  async sortBy(option) {
    await this.sortDropdown.selectOption(option);
  }

  async getCartBadgeCount() {
    const badge = this.cartBadge;
    if (await badge.isVisible()) {
      return parseInt(await badge.textContent());
    }
    return 0;
  }

  async goToCart() {
    await this.cartIcon.click();
  }
}