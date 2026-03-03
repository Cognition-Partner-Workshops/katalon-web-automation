/**
 * Base Page Object providing common page interactions.
 * All page objects should extend this class.
 *
 * Replaces common Katalon WebUI.* method patterns used across test cases.
 */
import { type Page, type Locator, expect } from '@playwright/test';
import { logStep } from '../utils/logger';

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a URL.
   * Replaces: WebUI.openBrowser(url) + WebUI.navigateToUrl(url)
   */
  async navigateTo(url: string): Promise<void> {
    logStep(`Navigate to: ${url}`);
    await this.page.goto(url);
  }

  /**
   * Navigate to a local HTML fixture file.
   * Replaces: WebUI.openBrowser(RunConfiguration.getProjectDir() + GlobalVariable.xxx_Html_path)
   */
  async navigateToLocalFile(filePath: string): Promise<void> {
    const fileUrl = `file://${filePath}`;
    logStep(`Navigate to local file: ${filePath}`);
    await this.page.goto(fileUrl);
  }

  /**
   * Click an element.
   * Replaces: WebUI.click(findTestObject(...))
   */
  async click(locator: Locator): Promise<void> {
    await locator.click();
  }

  /**
   * Fill text into an input.
   * Replaces: WebUI.setText(findTestObject(...), text)
   */
  async fill(locator: Locator, text: string): Promise<void> {
    await locator.fill(text);
  }

  /**
   * Get text content of an element.
   * Replaces: WebUI.getText(findTestObject(...))
   */
  async getText(locator: Locator): Promise<string> {
    const text = await locator.textContent();
    return text ?? '';
  }

  /**
   * Get an attribute value from an element.
   * Replaces: WebUI.getAttribute(findTestObject(...), attributeName)
   */
  async getAttribute(locator: Locator, attributeName: string): Promise<string | null> {
    return locator.getAttribute(attributeName);
  }

  /**
   * Select an option from a dropdown by value.
   * Replaces: WebUI.selectOptionByValue(findTestObject(...), value, isRegex)
   */
  async selectByValue(locator: Locator, value: string): Promise<void> {
    await locator.selectOption({ value });
  }

  /**
   * Select an option from a dropdown by visible text (label).
   * Replaces: WebUI.selectOptionByLabel(findTestObject(...), label, isRegex)
   */
  async selectByLabel(locator: Locator, label: string): Promise<void> {
    await locator.selectOption({ label });
  }

  /**
   * Select an option from a dropdown by index.
   * Replaces: WebUI.selectOptionByIndex(findTestObject(...), index)
   */
  async selectByIndex(locator: Locator, index: number): Promise<void> {
    await locator.selectOption({ index });
  }

  /**
   * Wait for page load state.
   * Replaces: WebUI.waitForPageLoad(timeout)
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Upload a file to a file input.
   * Replaces: WebUI.uploadFile(findTestObject(...), filePath)
   */
  async uploadFile(locator: Locator, filePath: string): Promise<void> {
    logStep(`Upload file: ${filePath}`);
    await locator.setInputFiles(filePath);
  }

  /**
   * Accept a browser alert/dialog.
   * Replaces: WebUI.acceptAlert()
   */
  async acceptAlert(): Promise<string> {
    return new Promise((resolve) => {
      this.page.once('dialog', async (dialog) => {
        const message = dialog.message();
        await dialog.accept();
        resolve(message);
      });
    });
  }

  /**
   * Dismiss a browser alert/dialog.
   * Replaces: WebUI.dismissAlert()
   */
  async dismissAlert(): Promise<string> {
    return new Promise((resolve) => {
      this.page.once('dialog', async (dialog) => {
        const message = dialog.message();
        await dialog.dismiss();
        resolve(message);
      });
    });
  }

  /**
   * Enter text in a prompt dialog and accept.
   * Replaces: driver.switchTo().alert().sendKeys(text)
   */
  async enterTextInAlert(text: string): Promise<void> {
    this.page.once('dialog', async (dialog) => {
      await dialog.accept(text);
    });
  }

  /**
   * Get alert text from a dialog.
   * Replaces: driver.switchTo().alert().getText()
   */
  async getAlertText(): Promise<string> {
    return new Promise((resolve) => {
      this.page.once('dialog', async (dialog) => {
        resolve(dialog.message());
        await dialog.dismiss();
      });
    });
  }

  /**
   * Switch to an iframe.
   * Replaces: WebUI.switchToFrame(findTestObject(...), timeout)
   */
  getFrame(locator: Locator) {
    return locator.contentFrame();
  }

  /**
   * Highlight an element (for debugging).
   * Replaces: Katalon HighlightElement keyword.
   */
  async highlightElement(locator: Locator): Promise<void> {
    await locator.evaluate((el) => {
      el.setAttribute('style', 'background: yellow; border: 5px solid red;');
    });
  }

  /**
   * Check a checkbox.
   * Replaces: WebUI.check(findTestObject(...))
   */
  async check(locator: Locator): Promise<void> {
    await locator.check();
  }

  /**
   * Uncheck a checkbox.
   * Replaces: WebUI.uncheck(findTestObject(...))
   */
  async uncheck(locator: Locator): Promise<void> {
    await locator.uncheck();
  }

  /**
   * Verify element is present on the page.
   * Replaces: WebUI.verifyElementPresent(obj, timeout)
   */
  async verifyElementPresent(locator: Locator, timeout?: number): Promise<void> {
    await expect(locator).toBeAttached({ timeout });
  }

  /**
   * Verify element is visible on the page.
   * Replaces: WebUI.verifyElementVisible(obj)
   */
  async verifyElementVisible(locator: Locator, timeout?: number): Promise<void> {
    await expect(locator).toBeVisible({ timeout });
  }

  /**
   * Scroll to an element.
   * Replaces: WebUI.scrollToElement(obj, timeout)
   */
  async scrollToElement(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }

  /**
   * Send keyboard keys to an element.
   * Replaces: WebUI.sendKeys(findTestObject(...), keys)
   */
  async sendKeys(locator: Locator, keys: string): Promise<void> {
    await locator.fill(keys);
  }
}
