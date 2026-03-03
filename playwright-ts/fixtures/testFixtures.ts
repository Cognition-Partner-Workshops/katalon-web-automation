/**
 * Custom test fixtures extending Playwright base test.
 * Provides app-specific fixtures and hooks for:
 *   - Logging test start/end
 *   - Screenshot on failure
 *   - Trace capture
 *
 * Replaces Katalon Test Listeners (TestListener.groovy @BeforeTestSuite / @AfterTestCase).
 */
import { test as base, type Page } from '@playwright/test';
import { logger, logTestStart, logTestEnd } from '../utils/logger';

/**
 * Extended test fixture type definitions.
 */
type AppFixtures = {
  /** Pre-configured page with logging hooks */
  appPage: Page;
};

/**
 * Extended test with app-specific fixtures and lifecycle hooks.
 */
export const test = base.extend<AppFixtures>({
  appPage: async ({ page }, use, testInfo) => {
    // --- Before each test ---
    logTestStart(testInfo.title);

    // Provide the page to the test
    await use(page);

    // --- After each test ---
    const status = testInfo.status === 'passed' ? 'passed'
      : testInfo.status === 'failed' ? 'failed'
      : 'skipped';

    // Capture screenshot on failure
    if (testInfo.status === 'failed') {
      const screenshotPath = testInfo.outputPath('failure-screenshot.png');
      await page.screenshot({ path: screenshotPath, fullPage: true });
      await testInfo.attach('failure-screenshot', {
        path: screenshotPath,
        contentType: 'image/png',
      });
      logger.error(`Test failed: ${testInfo.title} - ${testInfo.error?.message || 'Unknown error'}`);
    }

    logTestEnd(testInfo.title, status);
  },
});

export { expect } from '@playwright/test';
