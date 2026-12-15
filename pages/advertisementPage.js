import { BasePage } from './basePage.js';

export class AdvertisementPage extends BasePage {
  constructor(page) {
    super(page);
    this.title = page.getByTestId('ad-title');
    this.description = page.getByTestId('ad-description');
    this.price = page.getByTestId('ad-price');
    this.quantity = page.getByTestId('ad-quantity');
  }

  photo(title) {
    return this.page.getByRole('img', { name: `${title} - фото 1`, exact: true });
  }
}
