# UI-тесты Testboard

Проверки [Testboard](https://testboard.avito.com/) на JavaScript и Playwright в Chromium.

| Папка | Сценарии |
| --- | --- |
| `tests/create` | Публикация с фото, проверка в профиле, каталоге и карточке. Пустая форма, вход гостя, превышение лимитов цены и количества. |
| `tests/favorites` | Пустой список, добавление, обновление страницы, удаление и поиск без совпадений. |
| `tests/practice` | Валидация формы входа, вход через API и регистрация. |

## Подготовка

Понадобятся Node.js 22.15 или новее и учебный аккаунт Testboard.

```bash
git clone https://github.com/notcami/web-tests-student.git
cd web-tests-student
npm ci
npx playwright install chromium
cp .env.example .env
```

В локальном `.env` заполните `E2E_USER_EMAIL` и `E2E_USER_PASSWORD`. Адрес стенда задаётся в `BASE_URL`.

Каждый тест открывает новый контекст браузера. Для публикации используется сессия учебного аккаунта. В тестах избранного объявления создаются через API этого аккаунта, а браузер остаётся гостевым. Фото берётся из `assets/test-photo.png`. После теста фикстура проверяет владельца и удаляет только созданные в этом тесте объявления.

## Запуск

Один сценарий по названию

```bash
npx playwright test tests/create -g "цена выше лимита"
```

Все десять сценариев лабораторной по три раза

```bash
npx playwright test tests/create tests/favorites --repeat-each=3
```

Весь проект, включая практику

```bash
npx playwright test
```

## Отчёт

```bash
npx playwright show-report
```

В отчёте последнего запуска откройте упавший тест. В разделе Traces можно посмотреть действия, состояние страницы и сетевые запросы. Скриншот и trace сохраняются в `test-results/`.
