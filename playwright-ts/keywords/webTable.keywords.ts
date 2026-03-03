/**
 * Web Table keyword helpers.
 * Migrated from:
 *   Keywords/reusableComponents/VerifyDataInWebTable.groovy
 *   Keywords/reusableComponents/webTable.groovy
 *
 * All @Keyword methods converted to async functions accepting Page + Locator.
 * Thread.sleep() replaced with Playwright auto-waits.
 */
import { type Page, type Locator, expect } from '@playwright/test';
import { logger } from '../utils/logger';

/**
 * Verify that expected text exists in a specific column of a table.
 * Supports pagination via "next" link.
 *
 * Replaces: VerifyDataInWebTable.verify_expText_In_Colum_Table(tableObject, expText, expTextColNum)
 */
export async function verifyTextInTableColumn(
  page: Page,
  tableLocator: Locator,
  expText: string,
  colNum: number,
): Promise<void> {
  let found = false;

  while (!found) {
    const rows = tableLocator.locator('tr');
    const rowCount = await rows.count();

    for (let row = 0; row < rowCount; row++) {
      const cols = rows.nth(row).locator('td');
      const colCount = await cols.count();
      if (colCount === 0) continue;

      const actText = await cols.nth(colNum - 1).textContent();
      if (actText?.trim() === expText) {
        logger.info(`Found text "${expText}" in table at row ${row}, column ${colNum}`);
        found = true;
        break;
      }
    }

    if (found) break;

    // Check for pagination "next" link
    const nextLink = page.locator('li.next a');
    if ((await nextLink.count()) > 0) {
      await nextLink.click();
      await page.waitForLoadState('domcontentloaded');
    } else {
      throw new Error(`Text "${expText}" not found in table column ${colNum}`);
    }
  }
}

/**
 * Verify that expected text does NOT exist in a table column.
 *
 * Replaces: VerifyDataInWebTable.verify_Deleted_ExpText_In_Colum_Table(tableObject, expText, expTextColNum)
 */
export async function verifyDeletedTextInTableColumn(
  page: Page,
  tableLocator: Locator,
  expText: string,
  colNum: number,
): Promise<void> {
  let hasMorePages = true;

  while (hasMorePages) {
    const rows = tableLocator.locator('tr');
    const rowCount = await rows.count();

    for (let row = 0; row < rowCount; row++) {
      const cols = rows.nth(row).locator('td');
      const colCount = await cols.count();
      if (colCount === 0) continue;

      const actText = await cols.nth(colNum - 1).textContent();
      if (actText?.trim() === expText) {
        throw new Error(`Text "${expText}" should NOT be present in table but was found at row ${row}`);
      }
    }

    const nextLink = page.locator('li.next a');
    if ((await nextLink.count()) > 0) {
      await nextLink.click();
      await page.waitForLoadState('domcontentloaded');
    } else {
      hasMorePages = false;
    }
  }

  logger.info(`Confirmed text "${expText}" is not present in table column ${colNum}`);
}

/**
 * Verify multiple texts exist in the same row of a table.
 *
 * Replaces: VerifyDataInWebTable.verify_MultipleTexts_In_Colum_Table(...)
 */
export async function verifyMultipleTextsInTableRow(
  page: Page,
  tableLocator: Locator,
  expText1: string,
  col1: number,
  expText2: string,
  col2: number,
): Promise<void> {
  let found = false;

  while (!found) {
    const rows = tableLocator.locator('tr');
    const rowCount = await rows.count();

    for (let row = 0; row < rowCount; row++) {
      const cols = rows.nth(row).locator('td');
      const colCount = await cols.count();
      if (colCount === 0) continue;

      const actText1 = await cols.nth(col1 - 1).textContent();
      const actText2 = await cols.nth(col2 - 1).textContent();

      if (actText1?.trim() === expText1 && actText2?.trim() === expText2) {
        logger.info(`Found both texts "${expText1}" and "${expText2}" in same row`);
        found = true;
        break;
      }
    }

    if (found) break;

    const nextLink = page.locator('li.next a');
    if ((await nextLink.count()) > 0) {
      await nextLink.click();
      await page.waitForLoadState('domcontentloaded');
    } else {
      throw new Error(`Texts "${expText1}" and "${expText2}" not found in same table row`);
    }
  }
}

/**
 * Click an action link (edit/delete/view/update) in a table row matching text.
 *
 * Replaces: VerifyDataInWebTable.EditDelete_Click_Operation_In_WebTable(...)
 */
export async function editDeleteClickInTable(
  page: Page,
  tableLocator: Locator,
  expText: string,
  textColNum: number,
  operation: 'view' | 'update' | 'delete',
  operationColNum: number,
): Promise<void> {
  const anchorIndexMap: Record<string, number> = { view: 0, update: 1, delete: 2 };
  const anchorIndex = anchorIndexMap[operation];
  let found = false;

  while (!found) {
    const rows = tableLocator.locator('tr');
    const rowCount = await rows.count();

    for (let row = 0; row < rowCount; row++) {
      const cols = rows.nth(row).locator('td');
      const colCount = await cols.count();
      if (colCount === 0) continue;

      const actText = await cols.nth(textColNum - 1).textContent();
      if (actText?.trim() === expText) {
        const actionLinks = cols.nth(operationColNum - 1).locator('a');
        const link = actionLinks.nth(anchorIndex);
        await expect(link).toBeVisible();
        await link.click();
        logger.info(`Clicked "${operation}" for row with text "${expText}"`);
        found = true;
        break;
      }
    }

    if (found) break;

    const nextLink = page.locator('li.next a');
    if ((await nextLink.count()) > 0) {
      await nextLink.click();
      await page.waitForLoadState('domcontentloaded');
    } else {
      throw new Error(`Text "${expText}" not found in table column ${textColNum}`);
    }
  }
}

/**
 * Click the first anchor link in a specific column for a row matching text.
 *
 * Replaces: VerifyDataInWebTable.Peform_AnchorClick_Operation_In_Table(...)
 */
export async function performAnchorClickInTable(
  page: Page,
  tableLocator: Locator,
  expText: string,
  textColNum: number,
  clickColNum: number,
): Promise<void> {
  let found = false;

  while (!found) {
    const rows = tableLocator.locator('tr');
    const rowCount = await rows.count();

    for (let row = 0; row < rowCount; row++) {
      const cols = rows.nth(row).locator('td');
      const colCount = await cols.count();
      if (colCount === 0) continue;

      const actText = await cols.nth(textColNum - 1).textContent();
      if (actText?.trim() === expText) {
        const link = cols.nth(clickColNum - 1).locator('a').first();
        await link.click();
        logger.info(`Clicked anchor in column ${clickColNum} for row with text "${expText}"`);
        found = true;
        break;
      }
    }

    if (found) break;

    const nextLink = page.locator('li.next a');
    if ((await nextLink.count()) > 0) {
      await nextLink.click();
      await page.waitForLoadState('domcontentloaded');
    } else {
      throw new Error(`Text "${expText}" not found in table column ${textColNum}`);
    }
  }
}

/**
 * Click an anchor link in a table row by row name match, using xpath-style table traversal.
 *
 * Replaces: webTable.Edit_Delete_Update_Anchor_actions(ExpectedRowName, Column, AnchorLink)
 * @returns 1 if found and clicked, 0 if not found
 */
export async function editDeleteUpdateAnchorActions(
  page: Page,
  expectedRowName: string,
  column: number,
  anchorLink: number,
): Promise<number> {
  const tableBody = page.locator('table tbody');
  const rows = tableBody.locator('tr');
  const rowCount = await rows.count();

  for (let row = 0; row < rowCount; row++) {
    const cols = rows.nth(row).locator('td');
    const colCount = await cols.count();

    for (let col = 0; col < colCount; col++) {
      const cellText = await cols.nth(col).textContent();
      if (cellText?.trim() === expectedRowName) {
        const link = cols.nth(column - 1).locator('a').nth(anchorLink - 1);
        await link.click();
        return 1;
      }
    }
  }

  logger.warn(`Row with text "${expectedRowName}" not found in table`);
  return 0;
}

/**
 * Get text from a specific column span element in a table row matching text.
 *
 * Replaces: webTable.GetText_From_WebTable(ExpectedRowName, Column)
 */
export async function getTextFromWebTable(
  page: Page,
  expectedRowName: string,
  column: number,
): Promise<string> {
  const tableBody = page.locator('table tbody');
  const rows = tableBody.locator('tr');
  const rowCount = await rows.count();

  for (let row = 0; row < rowCount; row++) {
    const cols = rows.nth(row).locator('td');
    const colCount = await cols.count();

    for (let col = 0; col < colCount; col++) {
      const cellText = await cols.nth(col).textContent();
      if (cellText?.trim() === expectedRowName) {
        const spanText = await cols.nth(column - 1).locator('span').textContent();
        return spanText ?? '';
      }
    }
  }

  throw new Error(`Row with text "${expectedRowName}" not found in table`);
}

/**
 * Get text from a specific column (without span) in a table row matching text.
 *
 * Replaces: webTable.GetText_From_WebTable_Organisation(ExpectedRowName, Column)
 */
export async function getTextFromWebTableOrganisation(
  page: Page,
  expectedRowName: string,
  column: number,
): Promise<string> {
  const tableBody = page.locator('table tbody');
  const rows = tableBody.locator('tr');
  const rowCount = await rows.count();

  for (let row = 0; row < rowCount; row++) {
    const cols = rows.nth(row).locator('td');
    const colCount = await cols.count();

    for (let col = 0; col < colCount; col++) {
      const cellText = await cols.nth(col).textContent();
      if (cellText?.trim() === expectedRowName) {
        const text = await cols.nth(column - 1).textContent();
        return text ?? '';
      }
    }
  }

  throw new Error(`Row with text "${expectedRowName}" not found in table`);
}

/**
 * Select a checkbox in a table row matching text.
 *
 * Replaces: webTable.Selecting_CheckBox_From_WebTable(ExpectedRowName, Column)
 */
export async function selectCheckboxFromWebTable(
  page: Page,
  expectedRowName: string,
  column: number,
): Promise<string> {
  const tableBody = page.locator('table tbody');
  const rows = tableBody.locator('tr');
  const rowCount = await rows.count();

  for (let row = 0; row < rowCount; row++) {
    const cols = rows.nth(row).locator('td');
    const colCount = await cols.count();

    for (let col = 0; col < colCount; col++) {
      const cellText = await cols.nth(col).textContent();
      if (cellText?.trim() === expectedRowName) {
        const checkbox = cols.nth(column - 1).locator('input');
        await checkbox.click();
        const text = await checkbox.textContent();
        return text ?? '';
      }
    }
  }

  throw new Error(`Row with text "${expectedRowName}" not found in table`);
}
