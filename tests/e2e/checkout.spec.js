import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LogInPage.js';
import { InventoryPage } from '../../pages/InventoryPage.js';
import { CartPage } from '../../pages/CartPage.js';
import { CheckoutPage } from '../../pages/CheckoutPage.js';
import { users } from '../../test-data/users.js';

test.describe('Checkout E2E Tests', () => {
  let loginPage;
  let inventoryPage;
  let cartPage;
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
  });

  test('should complete full checkout flow', async () => {
    // Add item
    await inventoryPage.addToCartByName('Sauce Labs Backpack');
    await inventoryPage.goToCart();

    // Verify cart
    await cartPage.expectItemPresent('Sauce Labs Backpack');
    await cartPage.proceedToCheckout();

    // Fill checkout info
    await checkoutPage.fillShippingInfo('John', 'Doe', '12345');
    await checkoutPage.clickContinue();
    await checkoutPage.clickFinish();

    // Verify order complete
    await checkoutPage.expectOrderComplete();
  });

  test('should show error when first name is missing', async () => {
    await inventoryPage.addToCartByName('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.fillShippingInfo('', 'Doe', '12345');
    await checkoutPage.clickContinue();
    await checkoutPage.expectErrorMessage('First Name is required');
  });

  test('should show error when last name is missing', async () => {
    await inventoryPage.addToCartByName('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.fillShippingInfo('John', '', '12345');
    await checkoutPage.clickContinue();
    await checkoutPage.expectErrorMessage('Last Name is required');
  });

  test('should show error when postal code is missing', async () => {
    await inventoryPage.addToCartByName('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.fillShippingInfo('John', 'Doe', '');
    await checkoutPage.clickContinue();
    await checkoutPage.expectErrorMessage('Postal Code is required');
  });
});