/**
 * Selectors for File Upload/Download tests.
 * Migrated from: Object Repository/Upload File object/, Object Repository/Upload File.rs
 * HTML fixture: Html Files/UploadFile.html
 */
import { type Page } from '@playwright/test';

export function uploadSelectors(page: Page) {
  return {
    /** Upload File object/Upload File.rs — id=uploadfile */
    uploadFileInput: page.locator('#uploadfile'),

    /** Alternative upload input (id=uploadfile_0) used in some test cases */
    uploadFileInput0: page.locator('#uploadfile_0'),
  } as const;
}
