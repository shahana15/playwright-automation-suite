# Playwright Automation Suite

## Overview

This project is a comprehensive end-to-end test automation framework built using Playwright and JavaScript. It demonstrates modern QA automation practices including UI testing, API testing, cross-browser execution, CI/CD integration, and AI-assisted test generation.

The framework uses SauceDemo for UI automation and Reqres.in for API testing.

---

## Tech Stack

* Playwright
* JavaScript (Node.js)
* Page Object Model (POM)
* GitHub Actions CI/CD
* Postman
* Newman
* Reqres API
* Gemini AI (MCP-style test generation)
* Git & GitHub

---

## Key Features

### UI Test Automation

* Login functionality validation
* Logout validation
* Product inventory validation
* Add to cart functionality
* Remove from cart functionality
* Shopping cart validation
* Checkout process validation
* End-to-end purchase flow

### Authentication Edge Cases

* Valid user login
* Invalid credentials
* Empty username
* Empty password
* Empty fields
* Locked user validation
* SQL injection input testing
* XSS input testing

### API Automation

* GET requests
* POST requests
* PUT requests
* PATCH requests
* DELETE requests
* Authentication token handling
* API response validation
* Status code verification
* Response schema validation

### Cross-Browser Testing

* Chromium
* Firefox
* Mobile Chrome

### Test Reliability

* Retry mechanisms
* Explicit waits
* Robust assertions
* Independent test execution
* Parallel test execution

### Reporting

* HTML reports
* Screenshots on failure
* Video recording on failure
* Playwright traces
* GitHub Actions artifacts

### CI/CD

* GitHub Actions integration
* Automatic execution on push
* Automatic execution on pull requests
* Test report artifact generation

### AI-Assisted Testing

* Gemini-powered test generation experiments
* MCP-inspired workflow for generating additional API test scenarios

---

## Project Structure

```text
playwright-automation-suite/
│
├── pages/
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   └── CheckoutPage.js
│
├── tests/
│   ├── auth/
│   ├── ui/
│   ├── api/
│   └── e2e/
│
├── utils/
│
├── generated-tests/
│
├── playwright.config.js
├── package.json
└── .github/workflows/playwright.yml
```

---

## Test Execution Summary

* 40+ automated test cases
* Parallel execution using 4 workers
* 40 tests passing on Chromium
* 120 executions across Chromium, Firefox, and Mobile Chrome

---

## Running Tests

Install dependencies:

```bash
npm install
```

Run all tests:

```bash
npx playwright test
```

Run Chromium only:

```bash
npx playwright test --project=chromium
```

Run Firefox only:

```bash
npx playwright test --project=firefox
```

Run headed mode:

```bash
npx playwright test --headed
```

View HTML report:

```bash
npx playwright show-report
```

---

## Environment Variables

Create a `.env` file and configure:

```env
REQRES_API_KEY=your_api_key
GEMINI_API_KEY=your_api_key
```

Do not commit secrets or API keys to source control.

---

## CI/CD Pipeline

The project includes a GitHub Actions workflow that:

1. Installs dependencies
2. Installs Playwright browsers
3. Executes automated tests
4. Uploads Playwright reports as build artifacts

The pipeline runs automatically on every push and pull request.

---

## Learning Objectives

This project was built to gain practical experience with:

* Modern test automation frameworks
* API automation
* Cross-browser testing
* CI/CD integration
* Test framework architecture
* Secure secret management
* AI-assisted test generation

---

## Author

Sahana

Aspiring QA Automation Engineer focused on modern testing practices, automation frameworks, API testing, and CI/CD workflows.
