import { BasePage } from './basePage.js';

export class CreatePage extends BasePage {
  constructor(page) {
    super(page);
    this.form = page.getByTestId('create-ad-form');
    this.title = this.form.getByTestId('title-input');
    this.description = this.form.getByTestId('description-input');
    this.price = this.form.getByTestId('price-input');
    this.quantity = this.form.getByTestId('quantity-input');
    this.preview = this.form.getByTestId('new-photo-preview-0');
    this.loginHeading = page.getByRole('heading', { name: 'Вход в аккаунт', exact: true });
  }

  async open() {
    await super.open('/advertisements/create');
  }

  error(field) {
    return this.form.getByTestId(`${field}-error`);
  }

  async fill({ title, description, price, quantity, photo }) {
    await this.title.fill(title);
    await this.description.fill(description);
    await this.price.fill(String(price));
    await this.form.getByTestId('quantity-toggle').click();
    await this.quantity.fill(String(quantity));
    await this.form.getByTestId('photo-input').setInputFiles(photo);
  }

  async submit() {
    await this.form.getByTestId('submit-button').click();
  }
}
