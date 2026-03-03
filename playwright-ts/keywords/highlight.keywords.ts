/**
 * Element highlighting keyword helper.
 * Migrated from: Keywords/reusableComponents/HighlightElement.groovy
 */
import { type Locator } from '@playwright/test';

/**
 * Highlight an element with yellow background and red border for debugging.
 * Repeats 5 times to create a visual flashing effect.
 *
 * Replaces: HighlightElement.run(TestObject objectto)
 */
export async function highlightElement(locator: Locator): Promise<void> {
  for (let i = 0; i < 5; i++) {
    await locator.evaluate((el) => {
      el.setAttribute('style', 'background: yellow; border: 5px solid red;');
    });
  }
}
