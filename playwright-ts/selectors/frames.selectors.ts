/**
 * Selectors for Frame handling tests.
 * Migrated from: Object Repository/Frames/
 * HTML fixture: Html Files/How to Handle Frames.html
 * URL: http://the-internet.herokuapp.com/iframe
 */
import { type Page } from '@playwright/test';

export function framesSelectors(page: Page) {
  return {
    /** Frames/Frame Heading.rs — xpath=.//*[@id='content']/div/h3 */
    frameHeading: page.locator('#content div h3'),

    /** Frames/textArea_Iframe.rs — id=mce_0_ifr (the iframe element itself) */
    textAreaIframe: page.frameLocator('#mce_0_ifr'),

    /** Frames/TextArea.rs — xpath=//*[@id="tinymce"]/p (inside the iframe) */
    textAreaContent: page.frameLocator('#mce_0_ifr').locator('#tinymce p'),

    /** Frames/frame_Middle.rs — name=frame-middle */
    frameMiddle: page.frameLocator('[name="frame-middle"]'),

    /** Frames/Frame_Katalon Studio API Specification.rs — class=classFrame */
    frameKatalonApi: page.frameLocator('.classFrame'),

    /** Frames/Heading_Package.rs — xpath=//th[contains(.,'Package')] */
    headingPackage: page.locator('th:has-text("Package")'),

    /** Frames/Link_API Docs.rs — xpath for nav link */
    linkApiDocs: page.locator('#header nav a:has-text("API Docs")'),
  } as const;
}
