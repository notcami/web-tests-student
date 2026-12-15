import { BasePage } from './basePage.js';

export class ProfilePage extends BasePage {
  constructor(page) {
    super(page);
    this.myAds = page.getByTestId('my-ads-page');
    this.email = page.getByText('Email:', { exact: true }).locator('xpath=following-sibling::span[1]');
  }

  adTitle(title) {
    return this.myAds.getByText(title, { exact: true });
  }

  async openMyAds() {
    await this.page.getByTestId('my-ads-link').click();
  }
}
