// ============================================================
// FILE: utils/helpers.js
// WHAT IS THIS: Reusable helper functions used across tests
// ============================================================

// Generate a random email for test data
export function generateRandomEmail() {
  const timestamp = Date.now();
  return `testuser_${timestamp}@test.com`;
}

// Generate random user info for checkout
export function generateRandomUser() {
  return {
    firstName: 'Test',
    lastName: 'User',
    zip: '12345'
  };
}

// Convert price text like "$29.99" to number 29.99
export function formatPrice(priceText) {
  return parseFloat(priceText.replace('$', ''));
}

// Check if array is sorted A to Z
export function isSortedAZ(arr) {
  return arr.every((val, i) => i === 0 || arr[i - 1] <= val);
}

// Check if array is sorted low to high
export function isSortedLowHigh(arr) {
  return arr.every((val, i) => i === 0 || arr[i - 1] <= val);
}