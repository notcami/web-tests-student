import { AdsPage } from './adsPage.js';

export class MainPage extends AdsPage {
  constructor(page) {
    super(page);
    this.searchInput = page.getByTestId('search-input');
    this.loginButton = page.getByTestId('login-button-desktop');
    this.userMenu = page.getByTestId('user-menu-button');
    this.profileLink = page.getByTestId('profile-link');
  }

  async search(title) {
    await this.loginButton.or(this.userMenu).waitFor();
    await this.searchInput.fill(title);
    await this.page.getByText(`«${title}»`).waitFor();
  }

  async openLogin() {
    await this.loginButton.click();
  }

  async openProfile() {
    await this.userMenu.click();
    await this.profileLink.click();
  }
}
