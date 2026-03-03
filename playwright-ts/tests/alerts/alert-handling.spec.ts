/**
 * Alert Handling Tests
 * Migrated from: Scripts/How to Handle Alerts/
 *
 * Covers: Accepting a alert, Dismissing a alert,
 *   Entering a text in alert text box, Getting a text from alert
 *
 * Tags: @regression @alerts
 */
import { test, expect } from '../../fixtures/testFixtures';
import { alertSelectors } from '../../selectors/alerts.selectors';
import { env } from '../../utils/env';
import path from 'path';

const alertsHtml = path.join(env.htmlFixturesDir, 'How to Handle Alerts.html');
const alerts2Html = path.join(env.htmlFixturesDir, 'How to Handle Alerts2.html');

test.describe('Alert Handling @regression @alerts', () => {
  test('Accepting an alert @regression', async ({ page }) => {
    await page.goto(`file://${alertsHtml}`);

    const { btnClickHere } = alertSelectors(page);

    // Set up dialog handler before triggering the alert
    page.once('dialog', async (dialog) => {
      await dialog.accept();
    });

    await btnClickHere.click();
  });

  test('Dismissing an alert @regression', async ({ page }) => {
    await page.goto(`file://${alerts2Html}`);

    const { btnClickHere } = alertSelectors(page);

    page.once('dialog', async (dialog) => {
      await dialog.dismiss();
    });

    await btnClickHere.click();
  });

  test('Entering text in alert text box @regression', async ({ page }) => {
    await page.goto(`file://${alerts2Html}`);

    const { btnClickHere } = alertSelectors(page);

    // Set up dialog handler to type text and dismiss
    page.once('dialog', async (dialog) => {
      await dialog.accept('Testing');
    });

    await btnClickHere.click();
  });

  test('Getting text from alert @regression', async ({ page }) => {
    await page.goto(`file://${alerts2Html}`);

    const { btnClickHere } = alertSelectors(page);

    // Capture alert text
    const alertTextPromise = new Promise<string>((resolve) => {
      page.once('dialog', async (dialog) => {
        resolve(dialog.message());
        await dialog.dismiss();
      });
    });

    await btnClickHere.click();

    const alertText = await alertTextPromise;
    expect(alertText).toBe('Please enter your name');
  });
});
