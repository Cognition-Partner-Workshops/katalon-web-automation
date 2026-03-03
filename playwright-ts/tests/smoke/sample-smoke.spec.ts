/**
 * Sample smoke test to validate framework setup.
 * This test navigates to the Katalon demo site and verifies basic page elements.
 *
 * Migrated from: Katalon Record and Playback / Record and Play Back test case.
 * Tags: @smoke
 */
import { test, expect } from '../../fixtures/testFixtures';

test.describe('Sample Smoke Test @smoke', () => {
  test('should load Katalon demo homepage @smoke', async ({ appPage }) => {
    await appPage.goto('http://demoaut.katalon.com');
    await expect(appPage).toHaveTitle(/CURA/);
    await expect(appPage.locator('#btn-make-appointment')).toBeVisible();
  });
});
