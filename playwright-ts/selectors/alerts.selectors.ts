/**
 * Selectors for Alert handling tests.
 * Migrated from: Object Repository/Alerts/
 * HTML fixtures: Html Files/How to Handle Alerts.html, How to Handle Alerts2.html
 */
import { type Page } from '@playwright/test';

export function alertSelectors(page: Page) {
  return {
    /** Alerts/button_ClickHere.rs — id=AlertBoxBtn */
    btnClickHere: page.locator('#AlertBoxBtn'),

    /** Alert confirm button (from Alerts2.html) */
    btnConfirmBox: page.locator('#ConfirmBoxBtn'),

    /** Alert prompt button (from Alerts2.html) */
    btnPromptBox: page.locator('#PromptBoxBtn'),
  } as const;
}
