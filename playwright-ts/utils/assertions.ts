/**
 * Custom assertion helpers for Playwright tests.
 * Migrated from Katalon WebUI.verify* and TestNG Assert equivalents.
 */
import { expect, type Locator, type Page } from '@playwright/test';

/**
 * Verify that an element's text content matches the expected value.
 * Replaces: Katalon WebUI.verifyEqual(WebUI.getText(obj), expected)
 */
export async function verifyText(locator: Locator, expectedText: string): Promise<void> {
  await expect(locator).toHaveText(expectedText);
}

/**
 * Verify that an element is visible on the page.
 * Replaces: Katalon WebUI.verifyElementVisible(obj)
 */
export async function verifyElementVisible(
  locator: Locator,
  timeout?: number,
): Promise<void> {
  await expect(locator).toBeVisible({ timeout });
}

/**
 * Verify that an element is not visible on the page.
 */
export async function verifyElementNotVisible(
  locator: Locator,
  timeout?: number,
): Promise<void> {
  await expect(locator).not.toBeVisible({ timeout });
}

/**
 * Verify that a checkbox or radio is checked.
 * Replaces: Katalon WebUI.verifyElementChecked(obj, timeout)
 */
export async function verifyElementChecked(
  locator: Locator,
  timeout?: number,
): Promise<void> {
  await expect(locator).toBeChecked({ timeout });
}

/**
 * Verify that a checkbox or radio is NOT checked.
 * Replaces: Katalon WebUI.verifyElementNotChecked(obj, timeout)
 */
export async function verifyElementNotChecked(
  locator: Locator,
  timeout?: number,
): Promise<void> {
  await expect(locator).not.toBeChecked({ timeout });
}

/**
 * Verify that an element is clickable (visible and enabled).
 * Replaces: Katalon WebUI.verifyElementClickable(obj)
 */
export async function verifyElementClickable(
  locator: Locator,
  timeout?: number,
): Promise<void> {
  await expect(locator).toBeVisible({ timeout });
  await expect(locator).toBeEnabled({ timeout });
}

/**
 * Verify that an element is present on the page (attached to DOM).
 * Replaces: Katalon WebUI.verifyElementPresent(obj, timeout)
 */
export async function verifyElementPresent(
  locator: Locator,
  timeout?: number,
): Promise<void> {
  await expect(locator).toBeAttached({ timeout });
}

/**
 * Verify that a page's title matches expected value.
 */
export async function verifyPageTitle(page: Page, expectedTitle: string): Promise<void> {
  await expect(page).toHaveTitle(expectedTitle);
}

/**
 * Verify that two values are equal.
 * Replaces: Katalon WebUI.verifyEqual(actual, expected)
 */
export function verifyEqual<T>(actual: T, expected: T): void {
  expect(actual).toBe(expected);
}

/**
 * Verify that a string matches a pattern.
 * Replaces: Katalon WebUI.verifyMatch(actual, pattern, isRegex)
 */
export function verifyMatch(actual: string, pattern: string, isRegex: boolean): void {
  if (isRegex) {
    expect(actual).toMatch(new RegExp(pattern));
  } else {
    expect(actual).toBe(pattern);
  }
}
