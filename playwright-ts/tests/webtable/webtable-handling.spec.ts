/**
 * Web Table Handling Tests
 * Migrated from: Scripts/Webtable_Handling/
 *
 * Covers: WebTables_Handling_Example_1, WebTables_Handling_Example_2
 *
 * Tags: @regression @webtable
 */
import { test, expect } from '../../fixtures/testFixtures';
import { env } from '../../utils/env';
import path from 'path';

const webTable1Html = path.join(env.htmlFixturesDir, 'WebTable_Handling_Scenario1.html');
const webTable2Html = path.join(env.htmlFixturesDir, 'WebTable_Handling_Scenario2.html');

test.describe('Web Table Handling @regression @webtable', () => {
  test('Example 1 — find matching text in table and retrieve related cell @regression', async ({
    page,
  }) => {
    await page.goto(`file://${webTable1Html}`);

    const expectedValue = 'Pay Talk';
    const table = page.locator('//table/tbody');
    const rows = table.locator('tr');
    const rowCount = await rows.count();

    let found = false;
    for (let row = 0; row < rowCount; row++) {
      const cols = rows.nth(row).locator('td');
      const colCount = await cols.count();

      for (let col = 0; col < colCount; col++) {
        const cellText = (await cols.nth(col).textContent())?.trim() ?? '';

        if (cellText === expectedValue) {
          // Get country name from column index 2 (same row)
          const relatedCell = (await cols.nth(2).textContent())?.trim() ?? '';
          expect(relatedCell).toBeTruthy();
          found = true;
          break;
        }
      }
      if (found) break;
    }

    expect(found).toBe(true);
  });

  test('Example 2 — find matching text and click action link @regression', async ({ page }) => {
    await page.goto(`file://${webTable2Html}`);

    const expectedValue = '2018';
    const table = page.locator('//table/tbody');
    const rows = table.locator('tr');
    const rowCount = await rows.count();

    let found = false;
    for (let row = 0; row < rowCount; row++) {
      const cols = rows.nth(row).locator('td');
      const colCount = await cols.count();

      for (let col = 0; col < colCount; col++) {
        const cellText = (await cols.nth(col).textContent())?.trim() ?? '';

        if (cellText.toLowerCase() === expectedValue.toLowerCase()) {
          // Click the anchor in column 4 (action column)
          const actionLink = cols.nth(4).locator('a');
          if ((await actionLink.count()) > 0) {
            await actionLink.click();
          }
          found = true;
          break;
        }
      }
      if (found) break;
    }

    expect(found).toBe(true);
  });
});
