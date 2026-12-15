import { AdsPage } from './adsPage.js';

export class FavoritesPage extends AdsPage {
  constructor(page) {
    super(page);
    this.heading = page.getByTestId('favorites-title');
    this.empty = page.getByText('В избранном пока пусто', { exact: true });
    this.searchInput = page.getByTestId('favorites-search');
  }

  async open() {
    await super.open('/favorites');
  }

  async search(text) {
    await this.searchInput.fill(text);
  }
}
