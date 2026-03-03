/**
 * Datepicker handler keyword helper.
 * Migrated from: Keywords/reusableComponents/DatepickerHandler.groovy
 *
 * Handles Bootstrap-style datepicker with year/month/day navigation.
 * Thread.sleep() calls replaced with Playwright auto-waits.
 */
import { type Page, type Locator, expect } from '@playwright/test';
import { logger } from '../utils/logger';

const MONTH_LIST = [
  'None', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

/**
 * Handle a Bootstrap datepicker to select a specific date.
 *
 * Replaces: DatepickerHandler.handleDatepicker(TestObject calender, String day, String month, String year)
 *
 * @param page - Playwright Page
 * @param calendarLocator - Locator for the datepicker trigger element
 * @param day - Day as string (e.g., "15")
 * @param month - Month as string number (e.g., "3" for March)
 * @param year - Year as string (e.g., "2025")
 */
export async function handleDatepicker(
  page: Page,
  calendarLocator: Locator,
  day: string,
  month: string,
  year: string,
): Promise<void> {
  const expMonth = parseInt(month, 10);
  const expYear = parseInt(year, 10);

  // Click the datepicker to open it
  await calendarLocator.click();

  // Click through to years view: days heading → months heading → years view
  const daysHeading = page.locator('.datepicker-days table thead tr:first-child th:nth-child(2)');
  await expect(daysHeading).toBeVisible();
  await daysHeading.click();

  const monthsHeading = page.locator('.datepicker-months table thead tr:first-child th:nth-child(2)');
  await expect(monthsHeading).toBeVisible();
  await monthsHeading.click();

  // Navigate to the correct year range
  let dateNotFound = true;
  while (dateNotFound) {
    const yearsHeading = page.locator('.datepicker-years table thead tr:first-child th:nth-child(2)');
    await expect(yearsHeading).toBeVisible();
    const headingText = await yearsHeading.textContent();

    if (!headingText) throw new Error('Could not read datepicker year range');

    const [minYearStr, maxYearStr] = headingText.split('-');
    const minYear = parseInt(minYearStr.trim(), 10);
    const maxYear = parseInt(maxYearStr.trim(), 10);

    if (expYear >= minYear && expYear <= maxYear) {
      // Select year
      const yearSpans = page.locator('.datepicker-years span.year');
      const yearCount = await yearSpans.count();
      for (let i = 0; i < yearCount; i++) {
        const text = await yearSpans.nth(i).textContent();
        if (text?.trim() === year) {
          await yearSpans.nth(i).click();
          break;
        }
      }

      // Select month
      const monthSpans = page.locator('.datepicker-months span.month');
      const monthCount = await monthSpans.count();
      for (let i = 0; i < monthCount; i++) {
        const text = await monthSpans.nth(i).textContent();
        if (text?.trim() === MONTH_LIST[expMonth]) {
          await monthSpans.nth(i).click();
          break;
        }
      }

      // Select day
      const dayTds = page.locator('.datepicker-days td.day');
      const dayCount = await dayTds.count();
      for (let i = 0; i < dayCount; i++) {
        const text = await dayTds.nth(i).textContent();
        if (text?.trim() === day) {
          await dayTds.nth(i).click();
          break;
        }
      }

      dateNotFound = false;
      logger.info(`Selected date: ${day}/${MONTH_LIST[expMonth]}/${year}`);
    } else if (expYear > maxYear) {
      // Click next to advance year range
      const nextBtn = page.locator('.datepicker-years table thead tr:first-child th.next');
      await nextBtn.click();
    } else {
      // Click prev to go back year range
      const prevBtn = page.locator('.datepicker-years table thead tr:first-child th.prev');
      await prevBtn.click();
    }
  }
}
