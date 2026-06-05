// ============================================================
// FILE: pages/BasePage.js
// WHAT IS THIS: Parent class for ALL page objects
// WHY: Contains common methods every page needs
//      Every page class will extend this
// HOW: Other pages do: class LoginPage extends BasePage
// ============================================================

export class BasePage {

  // constructor runs automatically when we create a new page object
  // page = the Playwright browser page (like a browser tab)
  constructor(page) {
    // store page so all methods in this class can use it
    this.page = page;
  }

  // ============================================================
  // NAVIGATE TO A URL
  // Usage: await this.navigate('/inventory.html')
  // ============================================================
  async navigate(url) {
    // goto() opens the URL in the browser
    // baseURL from config is automatically added
    await this.page.goto(url);
  }

  // ============================================================
  // WAIT FOR PAGE TO FULLY LOAD
  // Usage: await this.waitForPageLoad()
  // ============================================================
  async waitForPageLoad() {
    // networkidle = wait until no network requests for 500ms
    // means page is fully loaded
    await this.page.waitForLoadState('networkidle');
  }

  // ============================================================
  // GET THE PAGE TITLE
  // Usage: const title = await this.getTitle()
  // ============================================================
  async getTitle() {
    // title() returns the text in browser tab
    return await this.page.title();
  }

  // ============================================================
  // GET CURRENT URL
  // Usage: const url = await this.getCurrentUrl()
  // ============================================================
  async getCurrentUrl() {
    // url() returns what's currently in the browser address bar
    return this.page.url();
  }

  // ============================================================
  // TAKE A SCREENSHOT
  // Usage: await this.takeScreenshot('login-page')
  // ============================================================
  async takeScreenshot(name) {
    // saves screenshot as a png file with the given name
    await this.page.screenshot({ 
      path: `test-results/${name}.png`,
      fullPage: true  // captures entire page not just visible area
    });
  }

  // ============================================================
  // WAIT FOR AN ELEMENT TO BE VISIBLE
  // Usage: await this.waitForElement('[data-test="login-button"]')
  // ============================================================
  async waitForElement(selector) {
    // waits until the element appears on the page
    await this.page.waitForSelector(selector);
  }

}