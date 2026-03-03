/**
 * Smoke Tests — Quick sanity checks for critical paths.
 * Migrated from: Basic navigation patterns across multiple Katalon test cases.
 *
 * Tags: @smoke
 */
import { test, expect } from '../../fixtures/testFixtures';
import { CuraHealthcarePage } from '../../pages/CuraHealthcarePage';
import { env } from '../../utils/env';

test.describe('Smoke Tests @smoke', () => {
  test('CURA Healthcare homepage loads @smoke', async ({ page }) => {
    const cura = new CuraHealthcarePage(page);
    await cura.goToHomePage(env.urlKatalonDemo);
    await expect(cura.btnMakeAppointment).toBeVisible();
  });

  test('CURA Healthcare login flow @smoke', async ({ page }) => {
    const cura = new CuraHealthcarePage(page);
    await cura.goToHomePage(env.urlKatalonDemo);
    await cura.clickMakeAppointment();
    await cura.login('John Doe', 'ThisIsNotAPassword');
    await page.waitForLoadState('domcontentloaded');
    await expect(cura.headingMakeAppointment).toBeVisible();
  });

  test('The Internet — iframe page loads @smoke', async ({ page }) => {
    await page.goto(env.urlIframe);
    await expect(page.locator('#content div h3')).toBeVisible();
  });

  test('The Internet — windows page loads @smoke', async ({ page }) => {
    await page.goto(env.urlWindowHandling);
    await expect(page.locator('#content div h3')).toBeVisible();
  });
});
