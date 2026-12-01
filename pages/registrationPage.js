import { BasePage } from './basePage.js';

export class RegistrationPage extends BasePage {
  constructor(page) {
    super(page);
    const form = page.getByTestId('register-form');
    this.firstName = form.getByTestId('first-name-input');
    this.lastName = form.getByTestId('last-name-input');
    this.email = form.getByTestId('email-input');
    this.password = form.getByTestId('password-input');
    this.confirmPassword = form.getByTestId('confirm-password-input');
    this.birthDate = form.getByTestId('birthdate-input');
    this.submitButton = form.getByTestId('submit-button');
  }

  async register({ firstName, lastName, email, password, birthDate }) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.email.fill(email);
    await this.password.fill(password);
    await this.confirmPassword.fill(password);
    await this.birthDate.fill(birthDate);
    await this.submitButton.click();
    await this.page.waitForURL(url => url.pathname !== '/auth/register');
  }
}
