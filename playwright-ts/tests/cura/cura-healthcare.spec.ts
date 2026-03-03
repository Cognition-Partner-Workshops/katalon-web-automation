/**
 * CURA Healthcare Tests (Record and Playback + Test Data)
 * Migrated from: Scripts/Record and Playback/, Scripts/How to use Test Data/
 *
 * Covers:
 *   Record and Play Back, Change Element Names, Add Synchronization Commands,
 *   Add Commands at Runtime Record, Handle Button and CheckBox,
 *   Handle Radio Button, Handle Text Box,
 *   CSV file Test data reading, Excel file Test data reading,
 *   Internal Test data reading
 *
 * Tags: @smoke @regression @cura
 */
import { test, expect } from '../../fixtures/testFixtures';
import { CuraHealthcarePage } from '../../pages/CuraHealthcarePage';
import { env } from '../../utils/env';
import loginTestData from '../../test-data/login-test-data.json';

const CURA_URL = env.urlKatalonDemo;

test.describe('CURA Healthcare — Record and Playback @regression @cura', () => {
  test('Record and Play Back — navigate and login @smoke @regression', async ({ page }) => {
    const cura = new CuraHealthcarePage(page);

    await cura.goToHomePage(CURA_URL);
    await cura.clickMakeAppointment();
    await cura.btnLogin.click();
  });

  test('Change Element Names — navigate and login @regression', async ({ page }) => {
    const cura = new CuraHealthcarePage(page);

    await cura.goToHomePage(CURA_URL);
    await cura.clickMakeAppointment();
    await cura.btnLogin.click();
  });

  test('Add Synchronization Commands — verify elements present before action @regression', async ({
    page,
  }) => {
    const cura = new CuraHealthcarePage(page);

    await cura.goToHomePage(CURA_URL);
    await expect(cura.btnMakeAppointment).toBeVisible();
    await cura.clickMakeAppointment();

    await expect(cura.btnLogin).toBeVisible();
    await cura.btnLogin.click();
  });

  test('Add Commands at Runtime Record — verify presence then click @regression', async ({
    page,
  }) => {
    const cura = new CuraHealthcarePage(page);

    await cura.goToHomePage(CURA_URL);
    await expect(cura.btnMakeAppointment).toBeAttached({ timeout: 30_000 });
    await cura.clickMakeAppointment();

    await expect(cura.btnLogin).toBeAttached({ timeout: 30_000 });
    await cura.btnLogin.click();
  });

  test('Handle Button and CheckBox — full appointment flow @regression', async ({ page }) => {
    const cura = new CuraHealthcarePage(page);

    await cura.goToHomePage(CURA_URL);
    await cura.clickMakeAppointment();
    await cura.btnLogin.click();

    // Select facility
    await cura.selectFacility.selectOption('Hongkong CURA Healthcare Center');

    // Check hospital readmission
    await cura.chkHospitalReadmission.check();
    await expect(cura.chkHospitalReadmission).toBeChecked();

    // Uncheck hospital readmission
    await cura.chkHospitalReadmission.uncheck();
    await expect(cura.chkHospitalReadmission).not.toBeChecked();

    // Click Medicaid radio
    await cura.radioMedicaid.click();

    // Click calendar and select a date
    await cura.datepickerAddon.click();
    const dayCell = page.locator('.datepicker-days .day').first();
    await dayCell.click();

    // Enter comment
    await cura.txtComment.fill('Katalon');

    // Book appointment
    await cura.btnBookAppointment.click();
  });

  test('Handle Radio Button — toggle between radio buttons @regression', async ({ page }) => {
    const cura = new CuraHealthcarePage(page);

    await cura.goToHomePage(CURA_URL);
    await cura.clickMakeAppointment();
    await cura.btnLogin.click();

    // Select facility
    await cura.selectFacility.selectOption('Hongkong CURA Healthcare Center');

    // Check hospital readmission
    await cura.chkHospitalReadmission.check();

    // Check Medicaid radio and verify
    await cura.radioMedicaid.check();
    await expect(cura.radioMedicaid).toBeChecked();

    // Switch to None radio
    await cura.radioNone.check();

    // Verify Medicaid is no longer checked
    await expect(cura.radioMedicaid).not.toBeChecked();
    // Verify None is checked
    await expect(cura.radioNone).toBeChecked();

    // Click calendar and select date
    await cura.datepickerAddon.click();
    const dayCell = page.locator('.datepicker-days .day').first();
    await dayCell.click();

    // Enter comment and book
    await cura.txtComment.fill('Katalon');
    await cura.btnBookAppointment.click();
  });

  test('Handle Text Box — verify input attribute value @regression', async ({ page }) => {
    const cura = new CuraHealthcarePage(page);

    await cura.goToHomePage(CURA_URL);
    await cura.clickMakeAppointment();

    const userName = 'katalon';
    await cura.inputUsername.fill(userName);

    // Verify the attribute value matches what was entered
    await expect(cura.inputUsername).toHaveAttribute('value', userName);
  });
});

test.describe('CURA Healthcare — Test Data @regression @cura @data-driven', () => {
  test('CSV file Test data reading — login and verify heading @regression', async ({ page }) => {
    const cura = new CuraHealthcarePage(page);

    await cura.goToHomePage(CURA_URL);
    await page.waitForLoadState('domcontentloaded');

    await cura.clickMakeAppointment();
    await cura.btnLogin.click();
    await page.waitForLoadState('domcontentloaded');

    await expect(cura.headingMakeAppointment).toBeVisible();
    const heading = await cura.headingMakeAppointment.textContent();

    // CSV data column 4, row 1 = "Make Appointment"
    expect(heading?.trim()).toBe('Make Appointment');
  });

  test('Excel file Test data reading — login and verify heading @regression', async ({
    page,
  }) => {
    const cura = new CuraHealthcarePage(page);

    await cura.goToHomePage(CURA_URL);
    await page.waitForLoadState('domcontentloaded');

    await cura.clickMakeAppointment();
    await cura.btnLogin.click();
    await page.waitForLoadState('domcontentloaded');

    await expect(cura.headingMakeAppointment).toBeVisible();
    const heading = await cura.headingMakeAppointment.textContent();

    // Excel data column 4, row 1 = "Make Appointment"
    expect(heading?.trim()).toBe('Make Appointment');
  });

  test('Internal Test data reading — login and verify heading @regression', async ({ page }) => {
    const cura = new CuraHealthcarePage(page);

    await cura.goToHomePage(CURA_URL);
    await page.waitForLoadState('domcontentloaded');

    await cura.clickMakeAppointment();
    await cura.btnLogin.click();
    await page.waitForLoadState('domcontentloaded');

    await expect(cura.headingMakeAppointment).toBeVisible();
    const heading = await cura.headingMakeAppointment.textContent();

    // Internal data column 4, row 3 = "Make Appointment" (from valid login row)
    expect(heading?.trim()).toBe('Make Appointment');
  });

  test('Data-driven login with JSON test data @regression @data-driven', async ({ page }) => {
    // This test demonstrates using the migrated test data (from internal/CSV/Excel)
    // as a JSON fixture with the valid credential row
    const validRow = loginTestData.find((row) => row.typeOfInput === 'Valid');
    expect(validRow).toBeDefined();

    const cura = new CuraHealthcarePage(page);
    await cura.goToHomePage(CURA_URL);
    await page.waitForLoadState('domcontentloaded');

    await cura.clickMakeAppointment();
    await cura.login(validRow!.username, validRow!.password);
    await page.waitForLoadState('domcontentloaded');

    await expect(cura.headingMakeAppointment).toBeVisible();
  });
});
