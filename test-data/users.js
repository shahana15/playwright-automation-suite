// ============================================================
// FILE: test-data/users.js
// WHAT IS THIS: All test users for saucedemo.com
// WHY: Never hardcode usernames/passwords inside test files
//      If password changes, update HERE only - one place!
// ============================================================

// 'export const' means other files can use this data
export const users = {

  // Standard user - everything works normally
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
  },

  // Locked user - login should FAIL with error message
  locked: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },

  // Problem user - images are broken on purpose
  problem: {
    username: 'problem_user',
    password: 'secret_sauce',
  },

  // Glitch user - everything loads VERY slowly
  glitch: {
    username: 'performance_glitch_user',
    password: 'secret_sauce',
  },

  // Error user - some actions throw errors
  error: {
    username: 'error_user',
    password: 'secret_sauce',
  },

};

// All the page URLs we will navigate to
export const urls = {
  base: '/',                           // login page
  inventory: '/inventory.html',        // products page
  cart: '/cart.html',                  // cart page
  checkout1: '/checkout-step-one.html', // checkout info
  checkout2: '/checkout-step-two.html', // checkout review
  complete: '/checkout-complete.html',  // order done
};