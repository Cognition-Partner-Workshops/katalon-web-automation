# Migration Matrix: Katalon → Playwright TypeScript

## Inventory Summary

| Asset Type | Count | Status |
|---|---|---|
| Test Cases | 38 | Pending migration |
| Test Suites | 4 | Pending migration |
| Custom Keywords | 8 classes (20+ methods) | Pending migration |
| Object Repository Items | 42 | Pending migration |
| Test Listeners | 1 | Migrated to fixtures |
| Global Variables (Profiles) | 15 | Migrated to .env + env.ts |
| Data Files | 3 definitions + 2 external files | Pending migration |
| HTML Fixtures | 8 | Retained as-is (local test fixtures) |
| Image Files | 1 | Retained as-is |

---

## Test Cases — Classification & Mapping

### Module 1: DropDown_Handling (12 test cases)

| # | Katalon Test Case | Classification | Playwright Target | Tags |
|---|---|---|---|---|
| 1 | SelectByIndex | Simple | `tests/dropdown/dropdown-handling.spec.ts` | @regression @dropdown |
| 2 | SelectByLabel | Simple | `tests/dropdown/dropdown-handling.spec.ts` | @regression @dropdown |
| 3 | SelectByValue | Simple | `tests/dropdown/dropdown-handling.spec.ts` | @regression @dropdown |
| 4 | DeSelectByIndex | Simple | `tests/dropdown/dropdown-handling.spec.ts` | @regression @dropdown |
| 5 | DeSelectByLabel | Simple | `tests/dropdown/dropdown-handling.spec.ts` | @regression @dropdown |
| 6 | DeSelectByValue | Simple | `tests/dropdown/dropdown-handling.spec.ts` | @regression @dropdown |
| 7 | SelectAll_Option | Simple | `tests/dropdown/dropdown-handling.spec.ts` | @regression @dropdown |
| 8 | DeselectAll_Option | Simple | `tests/dropdown/dropdown-handling.spec.ts` | @regression @dropdown |
| 9 | Get_Number_Of_Selected_Option | Simple | `tests/dropdown/dropdown-handling.spec.ts` | @regression @dropdown |
| 10 | Get_Number_Of_Total_Option | Simple | `tests/dropdown/dropdown-handling.spec.ts` | @regression @dropdown |
| 11 | Verify_Option_Not_Present_By_Label | Simple | `tests/dropdown/dropdown-handling.spec.ts` | @regression @dropdown |
| 12 | Verify_Option_Not_Present_By_Value | Simple | `tests/dropdown/dropdown-handling.spec.ts` | @regression @dropdown |

### Module 2: How to Handle Alerts (4 test cases)

| # | Katalon Test Case | Classification | Playwright Target | Tags |
|---|---|---|---|---|
| 1 | Accepting a alert | Simple | `tests/alerts/alert-handling.spec.ts` | @regression @alerts |
| 2 | Dismissing a alert | Simple | `tests/alerts/alert-handling.spec.ts` | @regression @alerts |
| 3 | Entering a text in alert text box | Complex (driver-level) | `tests/alerts/alert-handling.spec.ts` | @regression @alerts |
| 4 | Getting a text from alert | Complex (driver-level) | `tests/alerts/alert-handling.spec.ts` | @regression @alerts |

### Module 3: How to Handle Frames (2 test cases)

| # | Katalon Test Case | Classification | Playwright Target | Tags |
|---|---|---|---|---|
| 1 | Switch To Frame | Complex (frames) | `tests/frames/frame-handling.spec.ts` | @regression @frames |
| 2 | Switch To Default Content | Complex (frames) | `tests/frames/frame-handling.spec.ts` | @regression @frames |

### Module 4: How to Handle Windows (3 test cases)

| # | Katalon Test Case | Classification | Playwright Target | Tags |
|---|---|---|---|---|
| 1 | Switch To Window Index | Complex (multi-tab) | `tests/windows/window-handling.spec.ts` | @regression @windows |
| 2 | Switch To Window Title | Complex (multi-tab) | `tests/windows/window-handling.spec.ts` | @regression @windows |
| 3 | Switch To Window Url | Complex (multi-tab) | `tests/windows/window-handling.spec.ts` | @regression @windows |

### Module 5: How to Handle File Uploads (3 test cases)

| # | Katalon Test Case | Classification | Playwright Target | Tags |
|---|---|---|---|---|
| 1 | Upload File | Simple | `tests/uploads/file-upload.spec.ts` | @regression @upload |
| 2 | Upload file by Sendkeys | Simple | `tests/uploads/file-upload.spec.ts` | @regression @upload |
| 3 | Verify File Downloaded | Complex (downloads) | `tests/uploads/file-download.spec.ts` | @regression @upload |

### Module 6: How to use Test Data (3 test cases)

| # | Katalon Test Case | Classification | Playwright Target | Tags |
|---|---|---|---|---|
| 1 | Internal Test data reading | Keyword-heavy (data-driven) | `tests/data/test-data-reading.spec.ts` | @regression @data |
| 2 | Excel file Test data reading | Keyword-heavy (data-driven) | `tests/data/test-data-reading.spec.ts` | @regression @data |
| 3 | CSV file Test data reading | Keyword-heavy (data-driven) | `tests/data/test-data-reading.spec.ts` | @regression @data |

### Module 7: Webtable_Handling (2 test cases)

| # | Katalon Test Case | Classification | Playwright Target | Tags |
|---|---|---|---|---|
| 1 | WebTables_Handling_Example_1 | Complex (driver-level DOM traversal) | `tests/webtable/webtable-handling.spec.ts` | @regression @webtable |
| 2 | WebTables_Handling_Example_2 | Complex (driver-level DOM traversal) | `tests/webtable/webtable-handling.spec.ts` | @regression @webtable |

### Module 8: Record and Playback (7 test cases)

| # | Katalon Test Case | Classification | Playwright Target | Tags |
|---|---|---|---|---|
| 1 | Record and Play Back | Simple | `tests/playback/record-playback.spec.ts` | @smoke @playback |
| 2 | Change Element Names | Simple | `tests/playback/record-playback.spec.ts` | @regression @playback |
| 3 | Add Synchronization Commands | Simple | `tests/playback/record-playback.spec.ts` | @regression @playback |
| 4 | Add Commands at Runtime Record | Simple | `tests/playback/record-playback.spec.ts` | @regression @playback |
| 5 | Handle Text Box | Simple | `tests/playback/record-playback.spec.ts` | @regression @playback |
| 6 | Handle Button and CheckBox | Simple | `tests/playback/record-playback.spec.ts` | @smoke @playback |
| 7 | Handle Radio Button | Simple | `tests/playback/record-playback.spec.ts` | @regression @playback |

### Module 9: Custom Keyword Dropdown Values Verification (2 test cases)

| # | Katalon Test Case | Classification | Playwright Target | Tags |
|---|---|---|---|---|
| 1 | DropDown_Values_Alphabetical Order | Keyword-heavy | `tests/dropdown/dropdown-keyword-verification.spec.ts` | @regression @dropdown |
| 2 | VerifyExpectedAndActualValuesInADropdown | Keyword-heavy | `tests/dropdown/dropdown-keyword-verification.spec.ts` | @regression @dropdown |

---

## Test Suites — Mapping

| Katalon Suite | Type | Playwright Equivalent | Execution |
|---|---|---|---|
| Regression Test Suite 1 | Standard (14 tests) | `npx playwright test --grep @regression` (subset 1) | grep + folder |
| Regression Test Suite 2 | Standard (7 tests) | `npx playwright test --grep @regression` (subset 2) | grep + folder |
| Regression Test Suite collection | Collection (Suite 1 + Suite 2) | `npx playwright test --grep @regression` | Full regression |
| New Test Suite | Standard (37 tests) | `npx playwright test` (all tests) | Full run |

---

## Custom Keywords — Mapping

### randomData/TestDataGenerator.groovy → `keywords/testData.keywords.ts`

| Groovy Method | TS Function | Notes |
|---|---|---|
| `getRandomParagraphs(int, int)` | `getRandomParagraphs(min: number, max: number)` | Use faker or custom implementation |
| `getRandomName(int, int)` | `getRandomName()` | Alpha-only random name |
| `getRandomFemaleName()` | `getRandomFemaleName()` | |
| `getRandomMaleName()` | `getRandomMaleName()` | |
| `getRandomFirstName()` | `getRandomFirstName()` | |
| `getRandomLastName()` | `getRandomLastName()` | |
| `getRandomCity()` | `getRandomCity()` | |
| `getRandomHeading(int)` | `getRandomHeading(wordCount: number)` | |
| `getRandomHeading_two(int, int)` | `getRandomHeadingRange(from: number, to: number)` | |
| `getRandomEmail()` | `getRandomEmail()` | |
| `set_RandomNumber(long)` | `getRandomNumber(length: number)` | Max 18 digits |
| `set_RandomNumberWithText(int)` | `getRandomAlphanumeric(length: number)` | UUID-based |
| `getRandomPhoneNumberINDIA()` | `getRandomIndianPhone()` | 10 digits, starts with 9 |
| `getRandom_Mailiantor_Email()` | `getRandomMailinatorEmail()` | @mailinator.com |

### reusableComponents/ → `keywords/*.keywords.ts`

| Groovy Class | TS Module | Key Methods |
|---|---|---|
| `VerifyDataInWebTable` | `keywords/webTable.keywords.ts` | `verifyTextInTableColumn()`, `verifyDeletedTextInTable()`, `verifyMultipleTextsInTable()`, `editDeleteClickInTable()`, `performAnchorClickInTable()` |
| `webTable` | `keywords/webTable.keywords.ts` | `editDeleteUpdateAnchorActions()`, `getTextFromWebTable()`, `getTextFromWebTableOrganisation()`, `selectCheckboxFromWebTable()` |
| `DatepickerHandler` | `keywords/datepicker.keywords.ts` | `handleDatepicker(page, calendarLocator, day, month, year)` |
| `HighlightElement` | `keywords/highlight.keywords.ts` | `highlightElement(page, locator)` |
| `VerifyDrodownValues_AlphabeticalOrder` | `keywords/dropdown.keywords.ts` | `verifyDropdownAlphabeticalOrder(page, locator)` |
| `VerifyExpectedAndActualOptionsInDropdown` | `keywords/dropdown.keywords.ts` | `verifyDropdownOptions(page, locator, expectedOptions)` |
| `Verify_Text_In_WebElement` | `keywords/textVerification.keywords.ts` | `verifyTextInElement(locator, expectedText)` |

---

## Object Repository — Mapping

### Alerts Module

| Katalon Object | Locator Strategy | Playwright Locator | Target File |
|---|---|---|---|
| `Alerts/button_ClickHere` | `id=AlertBoxBtn` | `page.locator('#AlertBoxBtn')` | `selectors/alerts.selectors.ts` |

### DropDown Module

| Katalon Object | Locator Strategy | Playwright Locator | Target File |
|---|---|---|---|
| `DropDown/comboBox_Role` | `id=Role` | `page.locator('#Role')` | `selectors/dropdown.selectors.ts` |
| `DropDown/dropdown_Month` | `id=months` | `page.locator('#months')` | `selectors/dropdown.selectors.ts` |

### Frames Module

| Katalon Object | Locator Strategy | Playwright Locator | Target File |
|---|---|---|---|
| `Frames/Frame Heading` | `xpath=.//*[@id='content']/div/h3` | `page.locator('#content div h3')` | `selectors/frames.selectors.ts` |
| `Frames/textArea_Iframe` | `id=mce_0_ifr` | `page.frameLocator('#mce_0_ifr')` | `selectors/frames.selectors.ts` |
| `Frames/TextArea` | `id=tinymce` | `frame.locator('#tinymce')` | `selectors/frames.selectors.ts` |

### Windows Module

| Katalon Object | Locator Strategy | Playwright Locator | Target File |
|---|---|---|---|
| `Windows/Link_Click Here` | `link text=Click Here` | `page.getByRole('link', { name: 'Click Here' })` | `selectors/windows.selectors.ts` |
| `Windows/Heading_New Window` | `tag=h3` | `page.locator('h3')` | `selectors/windows.selectors.ts` |

### CURA Healthcare / Record & Playback (demoaut.katalon.com)

| Katalon Object | Locator Strategy | Playwright Locator | Target File |
|---|---|---|---|
| `Page_CURA Healthcare Service/a_Make Appointment` | `id=btn-make-appointment` | `page.locator('#btn-make-appointment')` | `pages/CuraHealthcarePage.ts` |
| `Page_CURA Healthcare Service (1)/button_Login` | `id=btn-login` | `page.locator('#btn-login')` | `pages/CuraHealthcarePage.ts` |
| `Page_CURA Healthcare Service (2)/select_facility` | `id=combo_facility` | `page.locator('#combo_facility')` | `pages/CuraHealthcarePage.ts` |
| `Page_CURA Healthcare Service (2)/input_hospital_readmission` | `id=chk_hosp498` | `page.locator('#chk_hospitation')` | `pages/CuraHealthcarePage.ts` |
| `Page_CURA Healthcare Service (2)/textarea_comment` | `id=txt_comment` | `page.locator('#txt_comment')` | `pages/CuraHealthcarePage.ts` |
| `Page_CURA Healthcare Service (2)/button_Book Appointment` | `id=btn-book-appointment` | `page.locator('#btn-book-appointment')` | `pages/CuraHealthcarePage.ts` |
| `demoaut.katalon.com/link_Make Appointment` | `id=btn-make-appointment` | `page.locator('#btn-make-appointment')` | `pages/CuraHealthcarePage.ts` |
| `demoaut.katalon.com/button_Login` | `id=btn-login` | `page.locator('#btn-login')` | `pages/CuraHealthcarePage.ts` |
| `demoaut.katalon.com/heading_Make Appoitment` | `xpath=//h2` | `page.locator('h2')` | `pages/CuraHealthcarePage.ts` |
| `Upload File object/Upload File` | `id=uploadfile_0` | `page.locator('#uploadfile_0')` | `selectors/upload.selectors.ts` |

---

## Global Variables / Profiles — Mapping

| Katalon GlobalVariable | Type | Env Var / Config | Default Value |
|---|---|---|---|
| `URL_Katalon_Demo` | URL | `URL_KATALON_DEMO` | `http://demoaut.katalon.com` |
| `FileDownloadCheckingURL` | URL | `FILE_DOWNLOAD_URL` | `http://spreadsheetpage.com/index.php/file/C35/P10/` |
| `URL_Iframe` | URL | `URL_IFRAME` | `http://the-internet.herokuapp.com/iframe` |
| `URL_WindowHandeling` | URL | `URL_WINDOW_HANDLING` | `http://the-internet.herokuapp.com/windows` |
| `Dropdown_Html_path` | File path | `env.htmlFixturesDir + '/Dropdown.html'` | Resolved at runtime |
| `Alerts_Html_path` | File path | `env.htmlFixturesDir + '/How to Handle Alerts.html'` | Resolved at runtime |
| `Alert2_Html_Path` | File path | `env.htmlFixturesDir + '/How to Handle Alerts2.html'` | Resolved at runtime |
| `Frames_Html_Path` | File path | `env.htmlFixturesDir + '/How to Handle Frames.html'` | Resolved at runtime |
| `MultiSelection_dropDown_Html_Path` | File path | `env.htmlFixturesDir + '/MultiSelection_dropDown.html'` | Resolved at runtime |
| `UploadFile_Html_Path` | File path | `env.htmlFixturesDir + '/UploadFile.html'` | Resolved at runtime |
| `WebTable1_Html_Path` | File path | `env.htmlFixturesDir + '/WebTable_Handling_Scenario1.html'` | Resolved at runtime |
| `WebTable2_Html_Path` | File path | `env.htmlFixturesDir + '/WebTable_Handling_Scenario2.html'` | Resolved at runtime |
| `Image_Upload_Path` | File path | `env.imageFilesDir + '/Desert.jpg'` | Resolved at runtime |
| `Excel_TestData_Path` | File path | `env.testDataDir + '/Excel Test Data.xlsx'` | Resolved at runtime |
| `CSV_TestData_Path` | File path | `env.testDataDir + '/CSV Test Data File.csv'` | Resolved at runtime |

---

## Test Listener — Mapping

| Katalon Listener | Behavior | Playwright Equivalent |
|---|---|---|
| `TestListener.groovy` `@BeforeTestSuite sampleBeforeTestSuite()` | Calls `KatalonHelper.updateInfo()` (analytics) | Not needed. Replaced by `fixtures/testFixtures.ts` hooks for logging/screenshots |

---

## High-Risk Areas & Recommended Refactors

| Area | Risk | Recommendation |
|---|---|---|
| **File download verification** (`Verify File Downloaded`) | Uses hardcoded `D:\\` Windows path and `WebUI.delay(90)` | Rewrite using Playwright download API with `page.waitForEvent('download')` |
| **Data file paths** (Excel/CSV) | Absolute Windows paths (`C:\Users\Abhis\...`) | Use relative paths via `env.testDataDir` |
| **Thread.sleep() calls** in keywords | 18+ instances of `Thread.sleep(1500-5000)` | Replace with Playwright auto-waits and `expect()` assertions |
| **WebDriver direct access** in test scripts | Tests use `DriverFactory.getWebDriver()` for DOM traversal | Rewrite using Playwright Locator API |
| **Multi-window handling** | Katalon `switchToWindowTitle/Index/Url` | Use Playwright `context.waitForEvent('page')` |
| **Alert handling via Selenium** | Direct `driver.switchTo().alert()` calls | Use Playwright `page.on('dialog')` event handling |
| **WebTable keywords** | Heavy use of `By.xpath("//table/tbody")` traversal | Simplify with Playwright locator chaining and `nth()` |
| **DatepickerHandler** | Complex Selenium waits and `Thread.sleep()` | Rewrite with Playwright auto-waits and locator API |
| **HighlightElement keyword** | Uses `JavascriptExecutor` | Replace with `locator.evaluate()` |
| **lorem-2.1.jar dependency** | External JAR for random data generation | Replace with `@faker-js/faker` npm package or custom implementation |

---

## Data Files — Mapping

| Katalon Data File | Driver | Playwright Equivalent |
|---|---|---|
| `Internal Test Data.dat` | InternalData (3 rows: blank/invalid/valid login) | `utils/dataUtils.ts` → `internalLoginTestData` constant |
| `Excel file Test Data Login.dat` | ExcelFile (Sheet1) | `test-data/login-test-data.json` (converted from .xlsx) |
| `CSV File Test Data.dat` | CSV (comma-separated) | `test-data/csv-test-data.csv` (read via `readCsvData()`) |

---

## PR Sequence

| PR # | Title | Contents |
|---|---|---|
| 1 | `chore: scaffold playwright ts framework` | Config, package.json, tsconfig, eslint, prettier, folder structure, fixtures, utils, env, base page, migration matrix |
| 2 | `feat: migrate object repository + locator strategy` | Page objects, selectors modules, all 42 OR items converted |
| 3 | `feat: migrate custom keywords to ts helpers` | 8 keyword classes → TS modules with async functions |
| 4 | `feat: migrate tests for all modules` | 38 test cases converted with tags and suite grouping |
| 5 | `ci: add jenkins pipeline + reports` | Jenkinsfile, artifact publishing, targeted execution |
