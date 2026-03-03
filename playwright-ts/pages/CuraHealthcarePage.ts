/**
 * Page Object for CURA Healthcare Service (demoaut.katalon.com).
 * Migrated from: Object Repository/Page_CURA Healthcare Service/,
 *   Page_CURA Healthcare Service (1)/, Page_CURA Healthcare Service (2)/,
 *   demoaut.katalon.com/, Page_Home Page/, Page_Login/,
 *   and root-level login/appointment objects.
 */
import { type Page, type Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { logStep } from '../utils/logger';

export class CuraHealthcarePage extends BasePage {
  // --- Home Page ---
  /** Page_CURA Healthcare Service/a_Make Appointment.rs — id=btn-make-appointment */
  readonly btnMakeAppointment: Locator;

  // --- Login Page ---
  /** demoaut.katalon.com/input_UserName.rs — id=txt-username */
  readonly inputUsername: Locator;
  /** demoaut.katalon.com/input_Password.rs — id=txt-password */
  readonly inputPassword: Locator;
  /** Page_CURA Healthcare Service (1)/button_Login.rs — id=btn-login */
  readonly btnLogin: Locator;

  // --- Appointment Page ---
  /** demoaut.katalon.com/heading_Make Appoitment.rs — xpath for h2 */
  readonly headingMakeAppointment: Locator;
  /** Page_CURA Healthcare Service (2)/select_facility.rs — id=combo_facility */
  readonly selectFacility: Locator;
  /** Page_CURA Healthcare Service (2)/input_hospital_readmission.rs — id=chk_hospotal_readmission */
  readonly chkHospitalReadmission: Locator;
  /** Page_CURA Healthcare Service (2)/input_programs.rs / input_Medicaid Radio.rs — id=radio_program_medicaid */
  readonly radioMedicaid: Locator;
  /** Page_CURA Healthcare Service (2)/input_None Radio.rs — id=radio_program_none */
  readonly radioNone: Locator;
  /** Page_CURA Healthcare Service (2)/div_input-group-addon.rs — date picker trigger */
  readonly datepickerAddon: Locator;
  /** Page_CURA Healthcare Service (2)/td_3.rs — datepicker day cell */
  readonly datepickerDay: Locator;
  /** Page_CURA Healthcare Service (2)/textarea_comment.rs — id=txt_comment */
  readonly txtComment: Locator;
  /** Page_CURA Healthcare Service (2)/button_Book Appointment.rs — id=btn-book-appointment */
  readonly btnBookAppointment: Locator;
  /** Page_CURA Healthcare Service (1)/input_username.rs — id=txt-username (login page) */
  readonly inputUsernameLogin: Locator;

  constructor(page: Page) {
    super(page);

    // Home
    this.btnMakeAppointment = page.locator('#btn-make-appointment');

    // Login
    this.inputUsername = page.locator('#txt-username');
    this.inputPassword = page.locator('#txt-password');
    this.btnLogin = page.locator('#btn-login');
    this.inputUsernameLogin = page.locator('#txt-username');

    // Appointment
    this.headingMakeAppointment = page.locator('#appointment h2');
    this.selectFacility = page.locator('#combo_facility');
    this.chkHospitalReadmission = page.locator('#chk_hospotal_readmission');
    this.radioMedicaid = page.locator('#radio_program_medicaid');
    this.radioNone = page.locator('#radio_program_none');
    this.datepickerAddon = page.locator('.input-group-addon');
    this.datepickerDay = page.locator('.datepicker-days .day');
    this.txtComment = page.locator('#txt_comment');
    this.btnBookAppointment = page.locator('#btn-book-appointment');
  }

  /**
   * Navigate to CURA Healthcare homepage.
   */
  async goToHomePage(baseUrl: string): Promise<void> {
    logStep('Navigate to CURA Healthcare homepage');
    await this.navigateTo(baseUrl);
  }

  /**
   * Click "Make Appointment" button on homepage.
   * Replaces: WebUI.click(findTestObject('Page_CURA Healthcare Service/a_Make Appointment'))
   */
  async clickMakeAppointment(): Promise<void> {
    logStep('Click Make Appointment');
    await this.btnMakeAppointment.click();
  }

  /**
   * Login with credentials.
   * Replaces: WebUI.setText(username) + WebUI.setText(password) + WebUI.click(login)
   */
  async login(username: string, password: string): Promise<void> {
    logStep(`Login with user: ${username}`);
    await this.inputUsername.fill(username);
    await this.inputPassword.fill(password);
    await this.btnLogin.click();
  }

  /**
   * Fill appointment form and submit.
   */
  async bookAppointment(options: {
    facility?: string;
    hospitalReadmission?: boolean;
    program?: 'Medicaid' | 'None' | 'Medicare';
    comment?: string;
  }): Promise<void> {
    logStep('Fill appointment form');

    if (options.facility) {
      await this.selectFacility.selectOption(options.facility);
    }

    if (options.hospitalReadmission) {
      await this.chkHospitalReadmission.check();
    }

    if (options.program === 'Medicaid') {
      await this.radioMedicaid.click();
    } else if (options.program === 'None') {
      await this.radioNone.click();
    }

    if (options.comment) {
      await this.txtComment.fill(options.comment);
    }

    await this.btnBookAppointment.click();
  }

  /**
   * Verify appointment page heading is visible.
   */
  async verifyAppointmentPageLoaded(): Promise<void> {
    await expect(this.headingMakeAppointment).toBeVisible();
  }
}
