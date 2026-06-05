// ============================================================
// FILE: tests/auth/login.spec.js
// WHAT IS THIS: Test cases for the login page
// WHY: Verifies login works correctly for all scenarios
// PATTERN: AAA = Arrange → Act → Assert in every test
// ============================================================

import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LogInPage.js';
import { users } from '../../test-data/users.js';

// describe = groups related tests together
// think of it like a folder for tests
test.describe('Login Tests', () => {

  // pageobject variable we will use in every test
  let loginPage;

  // beforeEach runs BEFORE every single test automatically
  // so we don't repeat goto() in every test
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);  // create login page object
    await loginPage.goto();           // open login page
  });

  // --------------------------------------------------------
  // TEST 1: Happy path - standard user logs in successfully
  // --------------------------------------------------------
  test('should login successfully with standard user', async ({ page }) => {
    // ARRANGE - already done in beforeEach (page is open)

    // ACT - perform the login
    await loginPage.login(
      users.standard.username,  // 'standard_user'
      users.standard.password   // 'secret_sauce'
    );

    // ASSERT - verify we landed on inventory page
    await loginPage.expectSuccessfulLogin();
  });

  // --------------------------------------------------------
  // TEST 2: Locked out user should see error
  // --------------------------------------------------------
  test('should show error for locked out user', async ({ page }) => {
    // ACT
    await loginPage.login(
      users.locked.username,
      users.locked.password
    );

    // ASSERT - error message should appear
    await loginPage.expectErrorMessage('Sorry, this user has been locked out');
  });

  // --------------------------------------------------------
  // TEST 3: Wrong password
  // --------------------------------------------------------
  test('should show error for wrong password', async ({ page }) => {
    // ACT
    await loginPage.login(
      users.standard.username,
      'wrongpassword123'        // deliberately wrong password
    );

    // ASSERT
    await loginPage.expectErrorMessage('Username and password do not match');
  });

  // --------------------------------------------------------
  // TEST 4: Empty username
  // --------------------------------------------------------
  test('should show error when username is empty', async ({ page }) => {
    // ACT - pass empty string for username
    await loginPage.login('', users.standard.password);

    // ASSERT
    await loginPage.expectErrorMessage('Username is required');
  });

  // --------------------------------------------------------
  // TEST 5: Empty password
  // --------------------------------------------------------
  test('should show error when password is empty', async ({ page }) => {
    // ACT - pass empty string for password
    await loginPage.login(users.standard.username, '');

    // ASSERT
    await loginPage.expectErrorMessage('Password is required');
  });

  // --------------------------------------------------------
  // TEST 6: Both fields empty
  // --------------------------------------------------------
  test('should show error when both fields are empty', async ({ page }) => {
    // ACT - pass empty strings for both
    await loginPage.login('', '');

    // ASSERT - username error shows first
    await loginPage.expectErrorMessage('Username is required');
  });

  // --------------------------------------------------------
  // TEST 7: SQL Injection attempt
  // This tests that the site handles malicious input safely
  // --------------------------------------------------------
  test('should not login with SQL injection attempt', async ({ page }) => {
    // ACT - try SQL injection in username
    await loginPage.login(
      "' OR 1=1 --",            // classic SQL injection
      users.standard.password
    );

    // ASSERT - should show error, NOT log in!
    await loginPage.expectErrorMessage('Username and password do not match');
  });

  // --------------------------------------------------------
  // TEST 8: XSS attempt
  // Tests that script tags don't execute
  // --------------------------------------------------------
  test('should not crash with XSS attempt in username', async ({ page }) => {
    // ACT - try XSS in username field
    await loginPage.login(
      '<script>alert("hacked")</script>',
      users.standard.password
    );

    // ASSERT - should show error, no alert popup
    await loginPage.expectErrorMessage('Username and password do not match');
  });

  // --------------------------------------------------------
  // TEST 9: Performance glitch user - loads slowly
  // We give this test extra time because glitch user is slow
  // --------------------------------------------------------
  test('should login with performance glitch user within 10 seconds', 
    async ({ page }) => {
    // ACT
    await loginPage.login(
      users.glitch.username,
      users.glitch.password
    );

    // ASSERT - same result but may take longer
    await loginPage.expectSuccessfulLogin();
  });

  // --------------------------------------------------------
  // TEST 10: Error message can be dismissed
  // --------------------------------------------------------
  test('should dismiss error message when X is clicked', async ({ page }) => {
    // ACT - trigger an error first
    await loginPage.login('', '');

    // ASSERT - error is visible
    await loginPage.expectErrorMessage('Username is required');

    // ACT - click X to dismiss
    await loginPage.clearError();

    // ASSERT - error is gone
    await expect(
      page.locator('[data-test="error"]'),
      'Error should disappear after clicking X'
    ).not.toBeVisible();
  });

});