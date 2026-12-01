# UI-тесты Testboard

Практика по архитектуре UI-тестов на JavaScript и Playwright для [Testboard](https://testboard.avito.com/).

## Сценарии

- Пустая форма входа показывает ошибки «Email обязателен» и «Пароль обязателен».
- Вход через API подготавливает сессию. Тест открывает профиль через меню и проверяет email учебного аккаунта.
- Регистрация через форму создаёт пользователя с уникальным email. Тест проверяет этот email в профиле.

## Подготовка

Нужен Node.js 22.15 или новее.

```bash
git clone https://github.com/notcami/web-tests-student.git
cd web-tests-student
npm ci
npx playwright install chromium
cp .env.example .env
```

Для входа через API укажите в `.env` email и пароль действующего учебного аккаунта Testboard (`E2E_USER_EMAIL` и `E2E_USER_PASSWORD`). Гостевые сценарии работают без `.env`. Адрес стенда можно переопределить через `BASE_URL`.

## Запуск и проверка независимости

```bash
npm test -- tests/practice
npm test -- tests/practice -g 'пустая форма'
npm test -- tests/practice -g 'вход через API'
npm test -- tests/practice -g 'регистрация нового пользователя'
npm test -- tests/practice --repeat-each=3
npm run report
```

Playwright создаёт отдельный контекст браузера для каждого теста. При падении в `test-results/` сохраняются скриншот и trace.

## Структура

- `pages/` содержит Page Object главной страницы, окна входа, формы регистрации и профиля.
- `helpers/auth.js` получает сессию через API и записывает её в `localStorage`.
- `fixtures/auth.fixture.js` передаёт авторизованную страницу через `authedPage`.
- `configs/environment.js` загружает настройки стенда и данные учебного аккаунта.
- `tests/practice/login.spec.js` содержит сценарии и проверки.

[Условия практики](docs/02-architecture.md) · [Первая практика](docs/01-first-test.md) · [Лабораторная работа](docs/03-laboratory.md)
