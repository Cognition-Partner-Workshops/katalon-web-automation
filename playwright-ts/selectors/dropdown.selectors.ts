/**
 * Selectors for Dropdown handling tests.
 * Migrated from: Object Repository/DropDown/
 * HTML fixtures: Html Files/Dropdown.html, Html Files/MultiSelection_dropDown.html
 */
import { type Page } from '@playwright/test';

export function dropdownSelectors(page: Page) {
  return {
    /** DropDown/dropdown_Month.rs — id=months (single-select) */
    dropdownMonth: page.locator('#months'),

    /** DropDown/comboBox_Role.rs — id=Role (multi-select) */
    comboBoxRole: page.locator('#Role'),
  } as const;
}
