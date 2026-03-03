/**
 * Custom Keyword Dropdown Verification Tests
 * Migrated from: Scripts/Custom Keyword Dropdown Values Verification/
 *
 * Covers: DropDown_Values_Alphabetical Order,
 *   VerifyExpectedAndActualValuesInADropdown
 *
 * Tags: @regression @custom-keywords @dropdown
 */
import { test } from '../../fixtures/testFixtures';
import { dropdownSelectors } from '../../selectors/dropdown.selectors';
import {
  verifyDropdownAlphabeticalOrder,
  verifyDropdownOptions,
} from '../../keywords/dropdown.keywords';
import { env } from '../../utils/env';
import path from 'path';

const multiSelectHtml = path.join(env.htmlFixturesDir, 'MultiSelection_dropDown.html');

test.describe('Custom Keyword — Dropdown Verification @regression @custom-keywords', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(`file://${multiSelectHtml}`);
  });

  test('Verify dropdown values are in alphabetical order @regression', async ({ page }) => {
    const { comboBoxRole } = dropdownSelectors(page);

    await verifyDropdownAlphabeticalOrder(comboBoxRole);
  });

  test('Verify expected and actual dropdown values match @regression', async ({ page }) => {
    const { comboBoxRole } = dropdownSelectors(page);

    await verifyDropdownOptions(comboBoxRole, ['Admin', 'HR', 'Networking', 'Developer', 'Tester']);
  });
});
