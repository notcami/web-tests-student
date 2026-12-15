import { BasePage } from './basePage.js';

export class AdsPage extends BasePage {
  constructor(page) {
    super(page);
    this.cards = page.getByTestId('advertisement-card');
  }

  card(id) {
    return this.cards.filter({ has: this.page.locator(`a[href="/advertisements/${id}"]`) });
  }

  cardTitle(id) {
    return this.card(id).getByTestId('ad-card-title');
  }

  async openCard(id) {
    await this.cardTitle(id).click();
    await this.page.waitForURL(`/advertisements/${id}`, { waitUntil: 'domcontentloaded' });
  }

  heart(id) {
    return this.card(id).getByTestId('favorite-button');
  }

  async toggleFavorite(id) {
    await this.heart(id).click();
  }
}
