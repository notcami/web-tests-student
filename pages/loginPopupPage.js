import { BasePage } from './basePage.js';

export class LoginPopupPage extends BasePage {
  constructor(page) {
    super(page);
    const popup = page.getByTestId('login-modal');
    this.submitButton = popup.getByTestId('login-submit-button');
    this.emailError = popup.getByTestId('email-error');
    this.passwordError = popup.getByTestId('password-error');
    this.registrationLink = popup.getByTestId('login-modal-register-link');
  }

  async submit() {
    await this.submitButton.click();
  }

  async openRegistration() {
    await this.registrationLink.click();
  }
}
