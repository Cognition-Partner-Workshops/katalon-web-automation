/**
 * Window Handling Tests
 * Migrated from: Scripts/How to Handle Windows/
 *
 * Covers: Switch To Window Index, Switch To Window Title, Switch To Window Url
 *
 * Tags: @regression @windows
 */
import { test, expect } from '../../fixtures/testFixtures';
import { windowsSelectors } from '../../selectors/windows.selectors';
import { env } from '../../utils/env';

test.describe('Window Handling @regression @windows', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(env.urlWindowHandling);
  });

  test('Switch To Window Index — open new window and verify heading @regression', async ({
    page,
    context,
  }) => {
    const { linkClickHere } = windowsSelectors(page);

    // Listen for new page (window) before clicking
    const [newPage] = await Promise.all([context.waitForEvent('page'), linkClickHere.click()]);

    await newPage.waitForLoadState('domcontentloaded');

    // Verify heading in the new window
    const headingNewWindow = newPage.locator('div.example h3');
    await expect(headingNewWindow).toHaveText('New Window');
  });

  test('Switch To Window Title — verify new window by title @regression', async ({
    page,
    context,
  }) => {
    const { linkClickHere } = windowsSelectors(page);

    const [newPage] = await Promise.all([context.waitForEvent('page'), linkClickHere.click()]);

    await newPage.waitForLoadState('domcontentloaded');

    // Verify title of new window
    await expect(newPage).toHaveTitle('New Window');

    const headingNewWindow = newPage.locator('div.example h3');
    await expect(headingNewWindow).toHaveText('New Window');
  });

  test('Switch To Window URL — verify new window by URL @regression', async ({
    page,
    context,
  }) => {
    const { linkClickHere } = windowsSelectors(page);

    const [newPage] = await Promise.all([context.waitForEvent('page'), linkClickHere.click()]);

    await newPage.waitForLoadState('domcontentloaded');

    // Verify URL of the new window
    expect(newPage.url()).toContain('/windows/new');

    const headingNewWindow = newPage.locator('div.example h3');
    await expect(headingNewWindow).toHaveText('New Window');
  });
});
