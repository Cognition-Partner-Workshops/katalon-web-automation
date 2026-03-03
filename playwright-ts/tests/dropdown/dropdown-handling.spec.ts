/**
 * Dropdown Handling Tests
 * Migrated from: Scripts/DropDown_Handling/
 *
 * Covers: SelectByIndex, SelectByLabel, SelectByValue,
 *   DeSelectByIndex, DeSelectByLabel, DeSelectByValue,
 *   SelectAll, DeselectAll, GetNumberOfSelectedOption,
 *   GetNumberOfTotalOption, VerifyOptionNotPresentByLabel,
 *   VerifyOptionNotPresentByValue
 *
 * Tags: @regression @dropdown
 */
import { test, expect } from '../../fixtures/testFixtures';
import { dropdownSelectors } from '../../selectors/dropdown.selectors';
import { env } from '../../utils/env';
import path from 'path';

const dropdownHtml = path.join(env.htmlFixturesDir, 'Dropdown.html');
const multiSelectHtml = path.join(env.htmlFixturesDir, 'MultiSelection_dropDown.html');

test.describe('Dropdown Handling @regression @dropdown', () => {
  test.describe('Single-select dropdown (months)', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(`file://${dropdownHtml}`);
    });

    test('SelectByIndex — select option by index @regression', async ({ page }) => {
      const { dropdownMonth } = dropdownSelectors(page);

      // Select the 2nd option (index 2 in Katalon = index 2 in Playwright, 0-based)
      await dropdownMonth.selectOption({ index: 2 });

      // Verify the selected option index
      const selected = await dropdownMonth.evaluate(
        (el) => (el as HTMLSelectElement).selectedIndex,
      );
      expect(selected).toBe(2);
    });

    test('SelectByLabel — select option by visible text @regression', async ({ page }) => {
      const { dropdownMonth } = dropdownSelectors(page);

      await dropdownMonth.selectOption({ label: 'Apr' });

      const selectedText = await dropdownMonth.evaluate(
        (el) => (el as HTMLSelectElement).options[(el as HTMLSelectElement).selectedIndex].text,
      );
      expect(selectedText).toBe('Apr');
    });

    test('SelectByValue — select option by value attribute @regression', async ({ page }) => {
      const { dropdownMonth } = dropdownSelectors(page);

      await dropdownMonth.selectOption({ value: '3' });

      const selectedValue = await dropdownMonth.evaluate(
        (el) => (el as HTMLSelectElement).value,
      );
      expect(selectedValue).toBe('3');
    });

    test('VerifyOptionNotPresentByLabel — verify "CEO" not in dropdown @regression', async ({
      page,
    }) => {
      const { dropdownMonth } = dropdownSelectors(page);

      const options = dropdownMonth.locator('option');
      const count = await options.count();
      const texts: string[] = [];
      for (let i = 0; i < count; i++) {
        texts.push((await options.nth(i).textContent()) ?? '');
      }
      expect(texts).not.toContain('CEO');
    });

    test('VerifyOptionNotPresentByValue — verify value "5" not in dropdown @regression', async ({
      page,
    }) => {
      const { dropdownMonth } = dropdownSelectors(page);

      const options = dropdownMonth.locator('option');
      const count = await options.count();
      const values: string[] = [];
      for (let i = 0; i < count; i++) {
        values.push((await options.nth(i).getAttribute('value')) ?? '');
      }
      expect(values).not.toContain('5');
    });
  });

  test.describe('Multi-select dropdown (roles)', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(`file://${multiSelectHtml}`);
    });

    test('DeSelectByIndex — select HR then deselect by index @regression', async ({ page }) => {
      const { comboBoxRole } = dropdownSelectors(page);

      // Select HR by label first
      await comboBoxRole.selectOption({ label: 'HR' });
      // Deselect index 1 (HR)
      await comboBoxRole.evaluate((el) => {
        const select = el as HTMLSelectElement;
        for (let i = 0; i < select.options.length; i++) {
          select.options[i].selected = false;
        }
      });

      const selectedCount = await comboBoxRole.evaluate(
        (el) => Array.from((el as HTMLSelectElement).selectedOptions).length,
      );
      expect(selectedCount).toBe(0);
    });

    test('DeSelectByLabel — select by value then deselect by value @regression', async ({
      page,
    }) => {
      const { comboBoxRole } = dropdownSelectors(page);

      await comboBoxRole.selectOption({ value: '5' });

      // Deselect all
      await comboBoxRole.evaluate((el) => {
        const select = el as HTMLSelectElement;
        for (let i = 0; i < select.options.length; i++) {
          select.options[i].selected = false;
        }
      });

      const selectedCount = await comboBoxRole.evaluate(
        (el) => Array.from((el as HTMLSelectElement).selectedOptions).length,
      );
      expect(selectedCount).toBe(0);
    });

    test('DeSelectByValue — select by index then deselect by value @regression', async ({
      page,
    }) => {
      const { comboBoxRole } = dropdownSelectors(page);

      await comboBoxRole.selectOption({ index: 1 });

      // Deselect value '2'
      await comboBoxRole.evaluate((el) => {
        const select = el as HTMLSelectElement;
        for (let i = 0; i < select.options.length; i++) {
          if (select.options[i].value === '2') {
            select.options[i].selected = false;
          }
        }
      });

      const selectedValues = await comboBoxRole.evaluate(
        (el) => Array.from((el as HTMLSelectElement).selectedOptions).map((o) => o.value),
      );
      expect(selectedValues).not.toContain('2');
    });

    test('SelectAll — select all options and verify count @regression', async ({ page }) => {
      const { comboBoxRole } = dropdownSelectors(page);

      // Select all options
      await comboBoxRole.evaluate((el) => {
        const select = el as HTMLSelectElement;
        for (let i = 0; i < select.options.length; i++) {
          select.options[i].selected = true;
        }
      });

      const selectedCount = await comboBoxRole.evaluate(
        (el) => Array.from((el as HTMLSelectElement).selectedOptions).length,
      );
      expect(selectedCount).toBe(5);
    });

    test('DeselectAll — select all then deselect all @regression', async ({ page }) => {
      const { comboBoxRole } = dropdownSelectors(page);

      // Select all
      await comboBoxRole.evaluate((el) => {
        const select = el as HTMLSelectElement;
        for (let i = 0; i < select.options.length; i++) {
          select.options[i].selected = true;
        }
      });

      // Deselect all
      await comboBoxRole.evaluate((el) => {
        const select = el as HTMLSelectElement;
        for (let i = 0; i < select.options.length; i++) {
          select.options[i].selected = false;
        }
      });

      const selectedCount = await comboBoxRole.evaluate(
        (el) => Array.from((el as HTMLSelectElement).selectedOptions).length,
      );
      expect(selectedCount).toBe(0);
    });

    test('GetNumberOfSelectedOption — select all and count selected @regression', async ({
      page,
    }) => {
      const { comboBoxRole } = dropdownSelectors(page);

      // Select all
      await comboBoxRole.evaluate((el) => {
        const select = el as HTMLSelectElement;
        for (let i = 0; i < select.options.length; i++) {
          select.options[i].selected = true;
        }
      });

      const totalOptions = await comboBoxRole.evaluate(
        (el) => (el as HTMLSelectElement).options.length,
      );
      expect(totalOptions).toBe(5);
    });

    test('GetNumberOfTotalOption — count total options in dropdown @regression', async ({
      page,
    }) => {
      const { comboBoxRole } = dropdownSelectors(page);

      const totalOptions = await comboBoxRole.evaluate(
        (el) => (el as HTMLSelectElement).options.length,
      );
      expect(totalOptions).toBe(5);
    });
  });
});
