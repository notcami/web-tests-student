import { test, expect } from '../../fixtures/ads.fixture.js';
import { FavoritesPage } from '../../pages/favoritesPage.js';
import { MainPage } from '../../pages/mainPage.js';

async function addFromCatalog(main, ad) {
  await main.search(ad.title);
  await expect(main.cardTitle(ad.id)).toHaveText(ad.title);
  await main.toggleFavorite(ad.id);
  await expect(main.heart(ad.id)).toHaveAttribute('aria-pressed', 'true');
}

async function expectFavorite(favorites, ad) {
  await expect(favorites.cardTitle(ad.id)).toBeVisible();
  await expect(favorites.cardTitle(ad.id)).toHaveText(ad.title);
  await expect(favorites.heart(ad.id)).toHaveAttribute('aria-pressed', 'true');
}

async function expectEmpty(favorites) {
  await expect(favorites.empty).toBeVisible();
  await expect(favorites.cards).toHaveCount(0);
}

test('при первом открытии избранное гостя пусто', async ({ page }) => {
  const favorites = new FavoritesPage(page);
  await favorites.open();

  await expect(favorites.heading).toBeVisible();
  await expect(favorites.heading).toHaveText('Избранное');
  await expectEmpty(favorites);
});

test('гость добавляет объявление в избранное из каталога', async ({ page, ads }) => {
  const main = new MainPage(page);
  const favorites = new FavoritesPage(page);
  const ad = await ads.create();

  await main.open();
  await addFromCatalog(main, ad);
  await favorites.open();

  await expectFavorite(favorites, ad);
});

test('избранное сохраняется после обновления страницы', async ({ page, ads }) => {
  const main = new MainPage(page);
  const favorites = new FavoritesPage(page);
  const ad = await ads.create();

  await main.open();
  await addFromCatalog(main, ad);
  await favorites.open();
  await expectFavorite(favorites, ad);
  await page.reload({ waitUntil: 'domcontentloaded' });

  await expectFavorite(favorites, ad);
});

test('после удаления из избранного сердечко в каталоге не выбрано', async ({ page, ads }) => {
  const main = new MainPage(page);
  const favorites = new FavoritesPage(page);
  const ad = await ads.create();

  await main.open();
  await addFromCatalog(main, ad);
  await favorites.open();
  await expectFavorite(favorites, ad);
  await favorites.toggleFavorite(ad.id);
  await expectEmpty(favorites);

  await main.open();
  await main.search(ad.title);
  await expect(main.heart(ad.id)).toHaveAttribute('aria-pressed', 'false');
});

test('после очистки поиска без совпадений видны оба избранных объявления', async ({ page, ads }) => {
  const main = new MainPage(page);
  const favorites = new FavoritesPage(page);
  const first = await ads.create();
  const second = await ads.create();

  await main.open();
  await addFromCatalog(main, first);
  await addFromCatalog(main, second);
  await favorites.open();
  await expect(favorites.cards).toHaveCount(2);

  await favorites.search('велосипед');
  await expectEmpty(favorites);

  await favorites.search('');
  await expectFavorite(favorites, first);
  await expectFavorite(favorites, second);
});
