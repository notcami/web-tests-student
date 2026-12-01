import { randomUUID } from 'node:crypto';
import { loadCredentials } from '../../configs/environment.js';
import { test, expect } from '../../fixtures/auth.fixture.js';
import { LoginPopupPage } from '../../pages/loginPopupPage.js';
import { MainPage } from '../../pages/mainPage.js';
import { ProfilePage } from '../../pages/profilePage.js';
import { RegistrationPage } from '../../pages/registrationPage.js';

test('пустая форма показывает ошибки email и пароля', async ({ page }) => {
  const main = new MainPage(page);
  const loginPopup = new LoginPopupPage(page);
  await main.open();
  await main.openLogin();

  await loginPopup.submit();

  await expect(loginPopup.emailError).toHaveText('Email обязателен');
  await expect(loginPopup.passwordError).toHaveText('Пароль обязателен');
});

test('вход через API открывает профиль учебного аккаунта', async ({ authedPage }) => {
  const main = new MainPage(authedPage);
  const profile = new ProfilePage(authedPage);
  const { email } = loadCredentials();

  await main.openProfile();

  await expect(profile.email).toBeVisible();
  await expect(profile.email).toHaveText(email);
});

test('регистрация нового пользователя показывает его email в профиле', async ({ page }) => {
  const main = new MainPage(page);
  const loginPopup = new LoginPopupPage(page);
  const registration = new RegistrationPage(page);
  const profile = new ProfilePage(page);
  const user = {
    firstName: 'Ирина',
    lastName: 'Иванова',
    email: `qa-${randomUUID()}@example.com`,
    password: `Test9-${randomUUID()}`,
    birthDate: '2000-05-12',
  };
  await main.open();
  await main.openLogin();

  await loginPopup.openRegistration();
  await registration.register(user);
  await main.openProfile();

  await expect(profile.email).toBeVisible();
  await expect(profile.email).toHaveText(user.email);
});
