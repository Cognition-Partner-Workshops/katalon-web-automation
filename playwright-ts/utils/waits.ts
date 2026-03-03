/**
 * Wait utilities for Playwright tests.
 * Replaces Katalon WebUI.delay(), WebUI.waitForPageLoad(), WebUI.waitForElementVisible(), etc.
 *
 * IMPORTANT: Prefer Playwright auto-waits and expect assertions over explicit waits.
 * Use these helpers only when auto-waits are insufficient.
 */
import { expect, type Locator, type Page } from '@playwright/test';

/**
 * Wait for page to finish loading (network idle).
 * Replaces: Katalon WebUI.waitForPageLoad(timeout)
 */
export async function waitForPageLoad(page: Page): Promise<void> {
  await page.waitForLoadState('domcontentloaded');
}

/**
 * Wait for an element to become visible.
 * Replaces: Katalon WebUI.waitForElementVisible(obj, timeout)
 */
export async function waitForElementVisible(
  locator: Locator,
  timeout?: number,
): Promise<void> {
  await expect(locator).toBeVisible({ timeout });
}

/**
 * Wait for an element to be attached to the DOM.
 * Replaces: Katalon WebUI.waitForElementPresent(obj, timeout)
 */
export async function waitForElementPresent(
  locator: Locator,
  timeout?: number,
): Promise<void> {
  await expect(locator).toBeAttached({ timeout });
}

/**
 * Wait for navigation to complete after an action.
 */
export async function waitForNavigation(
  page: Page,
  action: () => Promise<void>,
): Promise<void> {
  await Promise.all([page.waitForLoadState('domcontentloaded'), action()]);
}
