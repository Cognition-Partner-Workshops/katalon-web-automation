/**
 * Frame Handling Tests
 * Migrated from: Scripts/How to Handle Frames/
 *
 * Covers: Switch To Frame, Switch To Default Content
 *
 * Tags: @regression @frames
 */
import { test, expect } from '../../fixtures/testFixtures';
import { env } from '../../utils/env';

test.describe('Frame Handling @regression @frames', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(env.urlIframe);
  });

  test('Switch To Frame — read text from iframe textarea @regression', async ({ page }) => {
    // Switch to the iframe containing TinyMCE editor
    const frame = page.frameLocator('#mce_0_ifr');

    // Scroll to and get text from the textarea inside the iframe
    const textArea = frame.locator('#tinymce p');
    await expect(textArea).toBeVisible();

    // Verify the content
    await expect(textArea).toHaveText('Your content goes here.');
  });

  test('Switch To Default Content — read from iframe then parent @regression', async ({
    page,
  }) => {
    // Switch to frame and read text
    const frame = page.frameLocator('#mce_0_ifr');
    const textArea = frame.locator('#tinymce p');

    // In Playwright we don't need to "switch back" — parent page is always accessible
    // Verify iframe text
    await expect(textArea).toHaveText('Your content goes here.');

    // Read heading from the parent page (outside iframe)
    const heading = page.locator('#content div h3');

    await expect(heading).toHaveText('An iFrame containing the TinyMCE WYSIWYG Editor');
  });
});
