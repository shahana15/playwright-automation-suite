import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LogInPage.js';
import { InventoryPage } from '../../pages/InventoryPage.js';
import { users } from '../../test-data/users.js';

test.describe('Inventory Tests', () => {
  let loginPage;
  let inventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.expectToBeOnPage();
  });

  test('should display exactly 6 products', async () => {
    const count = await inventoryPage.getProductCount();
    expect(count).toBe(6);
  });

  test('should add item to cart and show badge count 1', async () => {
    await inventoryPage.addToCartByName('Sauce Labs Backpack');
    const count = await inventoryPage.getCartBadgeCount();
    expect(count).toBe(1);
  });

  test('should add multiple items and show correct badge count', async () => {
    await inventoryPage.addToCartByName('Sauce Labs Backpack');
    await inventoryPage.addToCartByName('Sauce Labs Bike Light');
    const count = await inventoryPage.getCartBadgeCount();
    expect(count).toBe(2);
  });

  test('should remove item and update badge count', async () => {
    await inventoryPage.addToCartByName('Sauce Labs Backpack');
    await inventoryPage.removeFromCartByName('Sauce Labs Backpack');
    const count = await inventoryPage.getCartBadgeCount();
    expect(count).toBe(0);
  });
});