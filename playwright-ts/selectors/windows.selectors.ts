/**
 * Selectors for Window handling tests.
 * Migrated from: Object Repository/Windows/
 * URL: http://the-internet.herokuapp.com/windows
 */
import { type Page } from '@playwright/test';

export function windowsSelectors(page: Page) {
  return {
    /** Windows/Link_Click Here.rs — xpath=//*[@id="content"]/div/a */
    linkClickHere: page.locator('#content div a'),

    /** Windows/Heading_New Window.rs — xpath=//div[@class='example']/h3 */
    headingNewWindow: page.locator('div.example h3'),

    /** Windows/Heading_Opening a new window.rs — xpath=//*[@id="content"]/div/h3 */
    headingOpeningNewWindow: page.locator('#content div h3'),
  } as const;
}
