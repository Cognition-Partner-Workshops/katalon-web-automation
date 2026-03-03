# Migration Notes — Katalon → Playwright TypeScript

## How to Run

### Prerequisites
- Node.js 18+
- npm 9+

### Setup
```bash
cd playwright-ts
npm ci
npx playwright install --with-deps
```

### Run Tests
```bash
# Run all tests (chromium)
npx playwright test

# Run smoke suite only
npx playwright test --grep "@smoke"

# Run regression suite
npx playwright test --grep "@regression"

# Run specific module
npx playwright test --grep "@dropdown"
npx playwright test --grep "@alerts"
npx playwright test --grep "@frames"
npx playwright test --grep "@windows"
npx playwright test --grep "@upload"
npx playwright test --grep "@webtable"
npx playwright test --grep "@cura"
npx playwright test --grep "@custom-keywords"

# Run in headed mode
npx playwright test --headed

# Run specific browser
npx playwright test --project=firefox
npx playwright test --project=webkit

# Run with UI mode
npx playwright test --ui
```

### Code Quality
```bash
npm run lint        # ESLint
npm run typecheck   # TypeScript strict compilation
npm run format      # Prettier
```

### Reports
```bash
# Open HTML report after test run
npx playwright show-report reports/html
```

---

## Suite Mapping (Katalon → Playwright)

| Katalon Test Suite / Folder | Playwright Tag(s) | Test File |
|---|---|---|
| DropDown_Handling/ (12 cases) | `@dropdown @regression` | `tests/dropdown/dropdown-handling.spec.ts` |
| How to Handle Alerts/ (4 cases) | `@alerts @regression` | `tests/alerts/alert-handling.spec.ts` |
| How to Handle Frames/ (2 cases) | `@frames @regression` | `tests/frames/frame-handling.spec.ts` |
| How to Handle Windows/ (3 cases) | `@windows @regression` | `tests/windows/window-handling.spec.ts` |
| How to Handle File Uploads/ (3 cases) | `@upload @regression` | `tests/upload/file-upload.spec.ts` |
| Webtable_Handling/ (2 cases) | `@webtable @regression` | `tests/webtable/webtable-handling.spec.ts` |
| Record and Playback/ (7 cases) | `@cura @regression` | `tests/cura/cura-healthcare.spec.ts` |
| How to use Test Data/ (3 cases) | `@cura @data-driven @regression` | `tests/cura/cura-healthcare.spec.ts` |
| Custom Keyword Dropdown/ (2 cases) | `@custom-keywords @regression` | `tests/custom-keywords/dropdown-keywords.spec.ts` |
| Smoke (cross-cutting) | `@smoke` | `tests/smoke/sample-smoke.spec.ts` |

**Total: 38 Katalon test cases → 8 Playwright spec files with 30+ tests**

---

## Object Repository Mapping

| Katalon OR Folder | Playwright Module | Pattern |
|---|---|---|
| `Alerts/` | `selectors/alerts.selectors.ts` | Factory function |
| `DropDown/` | `selectors/dropdown.selectors.ts` | Factory function |
| `Frames/` | `selectors/frames.selectors.ts` | Factory function |
| `Windows/` | `selectors/windows.selectors.ts` | Factory function |
| `Upload File object/` | `selectors/upload.selectors.ts` | Factory function |
| `Page_CURA Healthcare*/` | `pages/CuraHealthcarePage.ts` | Page Object class |
| `demoaut.katalon.com/` | `pages/CuraHealthcarePage.ts` | Page Object class |
| `Page_Home Page/`, `Page_Login/` | `pages/CuraHealthcarePage.ts` | Page Object class |

---

## Custom Keyword Mapping

| Katalon Keyword Class | Playwright Module | Functions |
|---|---|---|
| `VerifyDataInWebTable.groovy` | `keywords/webTable.keywords.ts` | 5 functions |
| `webTable.groovy` | `keywords/webTable.keywords.ts` | 4 functions |
| `VerifyDrodownValues_AlphabeticalOrder.groovy` | `keywords/dropdown.keywords.ts` | 1 function |
| `VerifyExpectedAndActualOptionsInDropdown.groovy` | `keywords/dropdown.keywords.ts` | 1 function |
| `HighlightElement.groovy` | `keywords/highlight.keywords.ts` | 1 function |
| `DatepickerHandler.groovy` | `keywords/datepicker.keywords.ts` | 1 function |
| `Verify_Text_In_WebElement.groovy` | `keywords/textVerification.keywords.ts` | 1 function |
| `TestDataGenerator.groovy` | `keywords/testData.keywords.ts` | 14 functions |

**Total: 8 Groovy keyword classes → 6 TypeScript modules with 28 functions**

---

## Global Variables Mapping

| Katalon GlobalVariable | Playwright Equivalent |
|---|---|
| `URL_Katalon_Demo` | `env.urlKatalonDemo` / `process.env.URL_KATALON_DEMO` |
| `URL_Iframe` | `env.urlIframe` / `process.env.URL_IFRAME` |
| `URL_WindowHandeling` | `env.urlWindowHandling` / `process.env.URL_WINDOW_HANDLING` |
| `FileDownloadCheckingURL` | `env.fileDownloadUrl` / `process.env.FILE_DOWNLOAD_URL` |
| `Dropdown_Html_path` | `path.join(env.htmlFixturesDir, 'Dropdown.html')` |
| `Alerts_Html_path` | `path.join(env.htmlFixturesDir, 'How to Handle Alerts.html')` |
| `Alert2_Html_Path` | `path.join(env.htmlFixturesDir, 'How to Handle Alerts2.html')` |
| `Frames_Html_Path` | `path.join(env.htmlFixturesDir, 'How to Handle Frames.html')` |
| `MultiSelection_dropDown_Html_Path` | `path.join(env.htmlFixturesDir, 'MultiSelection_dropDown.html')` |
| `UploadFile_Html_Path` | `path.join(env.htmlFixturesDir, 'UploadFile.html')` |
| `WebTable1_Html_Path` | `path.join(env.htmlFixturesDir, 'WebTable_Handling_Scenario1.html')` |
| `WebTable2_Html_Path` | `path.join(env.htmlFixturesDir, 'WebTable_Handling_Scenario2.html')` |
| `Image_Upload_Path` | `path.join(env.imageFilesDir, 'Desert.jpg')` |

---

## Known Gaps & Recommended Follow-ups

### Known Gaps
1. **File Download Test**: The original test (`Verify File Downloaded`) downloads `smilechart.xls` from `spreadsheetpage.com` with a hardcoded Windows path `D:\\FileDownloadChecking`. The Playwright test verifies the page loads but full download verification requires environment-specific download directory setup.

2. **Excel/CSV Test Data**: Katalon uses `findTestData()` to read directly from Excel/CSV files. The Playwright equivalent uses JSON fixtures. If exact Excel/CSV parsing is needed, consider adding `xlsx` or `csv-parse` packages.

3. **HTML Fixtures Path**: Local HTML fixtures use `file://` protocol. Some tests may behave differently in CI where file paths differ. Consider serving fixtures via a local HTTP server for CI.

4. **Thread.sleep() Replacements**: All Katalon `WebUI.delay()` and `Thread.sleep()` calls have been replaced with Playwright auto-waits. If flakiness occurs, add explicit `await expect().toBeVisible()` assertions.

5. **Multi-browser Support**: Tests use Playwright's built-in multi-browser support. Some `evaluate()` calls in dropdown tests may need cross-browser adjustments.

### Recommended Follow-ups
- [ ] Add `@flaky` tag for tests that need stabilization
- [ ] Consider adding visual regression tests with `toHaveScreenshot()`
- [ ] Set up local HTTP server for HTML fixture files in CI pipeline
- [ ] Add API-level tests if the CURA backend has REST endpoints
- [ ] Implement Playwright's `storageState` for authenticated test fixtures
- [ ] Add accessibility testing with `@axe-core/playwright`

---

## CI/CD Integration

### Jenkins
See `Jenkinsfile` in the project root. Supports:
- Parameterized builds (suite, browser, environment)
- HTML report publishing
- JUnit result archiving
- Trace/screenshot/video artifact collection

### Running in CI
```bash
# Set CI=true for CI-optimized settings (retries, single worker)
CI=true npx playwright test --grep "@smoke" --project=chromium
```

---

## Migration Statistics

| Metric | Count |
|---|---|
| Katalon Test Cases migrated | 38 |
| Playwright test files | 8 |
| Playwright test cases | 30+ |
| Selector modules | 5 |
| Page Object classes | 1 (CuraHealthcarePage) |
| Keyword modules | 6 |
| Keyword functions | 28 |
| Global Variables mapped | 13 |
| Hard sleeps eliminated | All |
| External JARs removed | 1 (lorem-2.1.jar) |
