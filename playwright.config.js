// // @ts-check
// import { defineConfig, devices } from '@playwright/test';

// export default defineConfig({

//   // Look for test files inside 'tests' folder
//   testDir: './tests',

//   // Run multiple test files at same time
//   fullyParallel: true,

//   // Prevent test.only in CI/CD pipeline
//   forbidOnly: !!process.env.CI,

//   // Retry failed tests: 2 times in CI, 1 time locally
//   retries: process.env.CI ? 2 : 1,

//   // Run 2 tests at same time
//   workers: 2,

//   // Show results in terminal AND generate HTML report
//   reporter: [
//     ['html', { open: 'never' }],
//     ['list'],
//   ],

//   use: {
//     // Our target website - all tests start here
//     baseURL: 'https://www.saucedemo.com',

//     // Show browser visually
//     headless: false,

//     // Take screenshot when test fails
//     screenshot: 'only-on-failure',

//     // Record video when test fails and retries
//     video: 'on-first-retry',

//     // Record trace when test fails and retries
//     trace: 'on-first-retry',
// // trace: 'on',
//     // Max wait time for each action (click, fill etc)
//     actionTimeout: 10000,

//     // Max wait time for page to load
//     navigationTimeout: 30000,
//   },

//   projects: [
//     // Chrome
//     {
//       name: 'chromium',
//       use: { ...devices['Desktop Chrome'] },
//     },

//     // Firefox
//     {
//       name: 'firefox',
//       use: { ...devices['Desktop Firefox'] },
//     },

//     // Safari - now fixed!
//     {
//       name: 'webkit',
//       use: { ...devices['Desktop Safari'] },
//     },

//     // Mobile Chrome
//     {
//       name: 'Mobile Chrome',
//       use: { ...devices['Pixel 5'] },
//     },
//   ],

// });




require('dotenv').config();
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 2 : 4,
  reporter: [['html', { open: 'never' }], ['list']],

  use: {
    baseURL: 'https://www.saucedemo.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'on-first-retry',
    actionTimeout: 10000,
    navigationTimeout: 30000,
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'mobile-chrome', use: { ...devices['Pixel 5'] } },
  ],
});