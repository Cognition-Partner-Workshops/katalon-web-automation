/**
 * Environment configuration utility.
 * Migrated from Katalon GlobalVariables.glbl → process.env with typed config.
 */
import path from 'path';

export interface EnvConfig {
  /** Base URL for the application under test */
  baseUrl: string;
  /** Katalon demo site URL */
  urlKatalonDemo: string;
  /** URL for iframe handling tests */
  urlIframe: string;
  /** URL for window handling tests */
  urlWindowHandling: string;
  /** URL for file download checking */
  fileDownloadUrl: string;
  /** Project root directory */
  projectDir: string;
  /** Path to HTML fixtures directory */
  htmlFixturesDir: string;
  /** Path to test data files directory */
  testDataDir: string;
  /** Path to image files directory */
  imageFilesDir: string;
}

/**
 * Resolves an environment variable with a fallback default.
 */
function envOrDefault(key: string, fallback: string): string {
  return process.env[key] || fallback;
}

/**
 * Returns the project root directory (katalon-web-automation repo root).
 */
function getProjectDir(): string {
  return path.resolve(__dirname, '..', '..');
}

/**
 * Build a typed environment config from process.env with fallback defaults.
 * Maps Katalon GlobalVariables to environment variables.
 *
 * Katalon GlobalVariable → Env Var mapping:
 *   URL_Katalon_Demo           → URL_KATALON_DEMO
 *   URL_Iframe                 → URL_IFRAME
 *   URL_WindowHandeling        → URL_WINDOW_HANDLING
 *   FileDownloadCheckingURL    → FILE_DOWNLOAD_URL
 *   Dropdown_Html_path         → resolved via projectDir + /Html Files/
 *   Alerts_Html_path           → resolved via projectDir + /Html Files/
 *   Frames_Html_Path           → resolved via projectDir + /Html Files/
 *   UploadFile_Html_Path       → resolved via projectDir + /Html Files/
 *   WebTable1_Html_Path        → resolved via projectDir + /Html Files/
 *   WebTable2_Html_Path        → resolved via projectDir + /Html Files/
 *   MultiSelection_dropDown_Html_Path → resolved via projectDir + /Html Files/
 *   Image_Upload_Path          → resolved via projectDir + /Image Files/
 *   Excel_TestData_Path        → resolved via projectDir + /Test Data Files/
 *   CSV_TestData_Path          → resolved via projectDir + /Test Data Files/
 */
export function getEnvConfig(): EnvConfig {
  const projectDir = getProjectDir();

  return {
    baseUrl: envOrDefault('BASE_URL', 'http://demoaut.katalon.com'),
    urlKatalonDemo: envOrDefault('URL_KATALON_DEMO', 'http://demoaut.katalon.com'),
    urlIframe: envOrDefault('URL_IFRAME', 'http://the-internet.herokuapp.com/iframe'),
    urlWindowHandling: envOrDefault(
      'URL_WINDOW_HANDLING',
      'http://the-internet.herokuapp.com/windows',
    ),
    fileDownloadUrl: envOrDefault(
      'FILE_DOWNLOAD_URL',
      'http://spreadsheetpage.com/index.php/file/C35/P10/',
    ),
    projectDir,
    htmlFixturesDir: path.join(projectDir, 'Html Files'),
    testDataDir: path.join(projectDir, 'Test Data Files'),
    imageFilesDir: path.join(projectDir, 'Image Files'),
  };
}

/** Singleton config instance */
export const env = getEnvConfig();
