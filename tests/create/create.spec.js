import { test, expect } from '../../fixtures/ads.fixture.js';
import { AdvertisementPage } from '../../pages/advertisementPage.js';
import { CreatePage } from '../../pages/createPage.js';
import { MainPage } from '../../pages/mainPage.js';
import { ProfilePage } from '../../pages/profilePage.js';

test('объявление после публикации доступно в профиле и поиске', async ({ authedPage, publication }) => {
  const create = new CreatePage(authedPage);
  const main = new MainPage(authedPage);
  const profile = new ProfilePage(authedPage);
  const details = new AdvertisementPage(authedPage);
  const { data } = publication;

  await create.open();
  await create.fill(data);
  await create.submit();
  await expect(create.form).toBeHidden();
  await expect.poll(() => publication.id, 'ID опубликованного объявления').toBeTruthy();

  await main.openProfile();
  await expect(profile.email).toBeVisible();
  await profile.openMyAds();
  await expect(profile.adTitle(data.title)).toBeVisible();

  await main.open();
  await main.search(data.title);
  await expect(main.cardTitle(publication.id)).toBeVisible();
  await expect(main.cardTitle(publication.id)).toHaveText(data.title);
  await main.openCard(publication.id);

  await expect(details.title).toHaveText(data.title);
  await expect(details.description).toHaveText(data.description);
  await expect(details.price).toHaveText(`${data.price.toLocaleString('ru-RU')} ₽`);
  await expect(details.quantity).toHaveText(`В наличии ${data.quantity} шт.`);
  await expect(details.photo(data.title)).toBeVisible();
  await expect.poll(() => details.photo(data.title).evaluate(img => img.naturalWidth),
    'Фотография объявления должна загрузиться').toBeGreaterThan(0);
});

test('пустая форма показывает ошибки обязательных полей', async ({ authedPage, publication }) => {
  const create = new CreatePage(authedPage);
  await create.open();
  await create.submit();

  await expect(create.form).toBeVisible();
  await expect(create.error('title')).toBeVisible();
  await expect(create.error('title')).toHaveText('Введите название объявления');
  await expect(create.error('description')).toBeVisible();
  await expect(create.error('description')).toHaveText('Добавьте описание');
  await expect(create.error('photo')).toBeVisible();
  await expect(create.error('photo')).toHaveText('Загрузите хотя бы одну фотографию');
  expect(publication.requests).toHaveLength(0);
});

test('гость при переходе к созданию объявления попадает на страницу входа', async ({ page }) => {
  const create = new CreatePage(page);
  await create.open();

  await expect(page).toHaveURL('/auth/login');
  await expect(create.loginHeading).toBeVisible();
});

for (const { name, field, value, error } of [
  { name: 'цена выше лимита', field: 'price', value: 1_000_001, error: 'Цена не должна превышать 1 000 000 ₽' },
  { name: 'количество выше лимита', field: 'quantity', value: 101, error: 'Количество не должно превышать 100' },
]) {
  test(`${name} блокирует публикацию и сохраняет данные`, async ({ authedPage, publication }) => {
    const create = new CreatePage(authedPage);
    const data = { ...publication.data, [field]: value };
    await create.open();
    await create.fill(data);
    await create.submit();

    await expect(create.error(field)).toBeVisible();
    await expect(create.error(field)).toHaveText(error);
    await expect(create.form).toBeVisible();
    await expect(create.title).toHaveValue(data.title);
    await expect(create.description).toHaveValue(data.description);
    await expect(create.price).toHaveValue(String(data.price));
    await expect(create.quantity).toHaveValue(String(data.quantity));
    await expect(create.preview).toBeVisible();
    expect(publication.requests, 'Форма не должна отправлять POST на создание').toHaveLength(0);
  });
}
