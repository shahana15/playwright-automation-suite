// ============================================================
// FILE: pages/LoginPage.js
// WHAT IS THIS: Page Object for saucedemo.com login page
// WHY: All login actions live here. Tests never touch HTML directly.
//      If login page changes, we fix THIS file only - not 50 tests!
// HOW: Tests import this class and call its methods
// ============================================================

import { expect } from '@playwright/test';  // expect = for assertions
import { BasePage } from './BasePage.js';    // import parent class

export class LoginPage extends BasePage {

  constructor(page) {
    // super() calls BasePage constructor first - MANDATORY
    // gives us access to this.page
    super(page);

    // --------------------------------------------------------
    // LOCATORS - each one points to an HTML element
    // We use data-test attributes - most stable locator type
    // You inspected these yourself from the real HTML!
    // --------------------------------------------------------

    // points to <input data-test="username">
    this.usernameInput = page.locator('[data-test="username"]');

    // points to <input data-test="password">
    this.passwordInput = page.locator('[data-test="password"]');

    // points to <input data-test="login-button">
    this.loginButton = page.locator('[data-test="login-button"]');

    // points to <h3 data-test="error">
    // this only appears AFTER a failed login attempt
    this.errorMessage = page.locator('[data-test="error"]');
  }

  // --------------------------------------------------------
  // METHOD: goto()
  // WHAT: Opens the login page in browser
  // HOW: Uses navigate() from BasePage
  // --------------------------------------------------------
  async goto() {
    await this.navigate('/');  // / = https://www.saucedemo.com/
    // make sure login button is visible before doing anything
    await expect(this.loginButton).toBeVisible();
  }

  // --------------------------------------------------------
  // METHOD: login(username, password)
  // WHAT: Types username, types password, clicks login button
  // USAGE: await loginPage.login('standard_user', 'secret_sauce')
  // --------------------------------------------------------
  async login(username, password) {
    await this.usernameInput.fill(username);   // types into username box
    await this.passwordInput.fill(password);   // types into password box
    await this.loginButton.click();            // clicks Login button
  }

  // --------------------------------------------------------
  // METHOD: expectSuccessfulLogin()
  // WHAT: Asserts that login worked - URL should change to /inventory
  // WHEN: Call this AFTER login() when you expect it to PASS
  // --------------------------------------------------------
  async expectSuccessfulLogin() {
    await expect(
      this.page,
      'After successful login, URL must contain /inventory'
    ).toHaveURL(/inventory/);
  }

  // --------------------------------------------------------
  // METHOD: expectErrorMessage(text)
  // WHAT: Asserts error message is visible with correct text
  // WHEN: Call this AFTER login() when you expect it to FAIL
  // USAGE: await loginPage.expectErrorMessage('Password is required')
  // --------------------------------------------------------
  async expectErrorMessage(text) {
    // first check the error element is visible
    await expect(
      this.errorMessage,
      'Error message element should be visible'
    ).toBeVisible();

    // then check it contains the right text
    await expect(
      this.errorMessage,
      `Error should say: ${text}`
    ).toContainText(text);
  }

  // --------------------------------------------------------
  // METHOD: clearError()
  // WHAT: Clicks the X button to dismiss the error message
  // --------------------------------------------------------
  async clearError() {
    await this.page.locator('[data-test="error-button"]').click();
    // after clicking X, error should disappear
    await expect(this.errorMessage).not.toBeVisible();
  }
}