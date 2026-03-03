/**
 * Text verification keyword helper.
 * Migrated from: Keywords/reusableComponents/Verify_Text_In_WebElement.groovy
 */
import { type Locator, expect } from '@playwright/test';

/**
 * Verify the text content of a web element matches expected text.
 *
 * Replaces: Verify_Text_In_WebElement.verifyTextInWebelement(TestObject objectto, String expText)
 */
export async function verifyTextInElement(locator: Locator, expectedText: string): Promise<void> {
  await expect(locator).toHaveText(expectedText);
}
