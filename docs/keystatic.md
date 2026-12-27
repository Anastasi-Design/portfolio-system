# Адмінка кейсів — `/keystatic`

Keystatic дає змогу редагувати кейси у формі, без коду. Працює в GitHub-режимі: вхід через GitHub, а «Зберегти» — це коміт у репозиторій `Anastasi-Design/portfolio-system`.

- Живий сайт: https://portfolio-system-taupe.vercel.app/keystatic або https://anastasi-design.gallery/keystatic. Працює, коли у Vercel додані ключі (нижче); без них — 404.
- Локально: `npm run dev`, далі http://127.0.0.1:3000/keystatic. Зберігає теж у GitHub, а не в теку проєкту.

Адмінка відкривається на весь екран, без шапки й футера сайту.

## Як змінити кейс

1. Відкрити колекцію Work і вибрати кейс (або «Додати»).
2. Змінити поля й натиснути «Зберегти». Зміна одразу стає комітом у вибраній гілці.
3. Коміт у `main` публікує сайт: Vercel збирає його сам, за хвилину-дві зміна на сайті.
4. Чернетку можна подивитися кнопкою «Preview» — див. [docs/work.md](work.md).
5. Перед роботою з кодом забрати ці коміти на комп'ютер: `git pull`.

## GitHub App і ключі

GitHub App дозволяє адмінці входити через GitHub і писати в репозиторій. Створюється лише з локальної адмінки, встановлюється лише на репозиторій портфоліо (Only select repositories).

Адреси повернення (Callback URL) в налаштуваннях App, крім локальних:

- `https://portfolio-system-taupe.vercel.app/api/keystatic/github/oauth/callback`
- `https://anastasi-design.gallery/api/keystatic/github/oauth/callback`

Ключі Keystatic записує у файл `.env` (у git він не потрапляє). Ті самі чотири змінні мають бути у Vercel:

- `KEYSTATIC_GITHUB_CLIENT_ID`
- `KEYSTATIC_GITHUB_CLIENT_SECRET`
- `KEYSTATIC_SECRET`
- `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`

Після додавання чи зміни змінних потрібен новий деплой.

## Колекція Work

Налаштування — `keystatic.config.ts`. Один кейс — один файл `src/content/work/<slug>.mdoc`: угорі поля, нижче текст кейсу. Картинки — у `src/assets/works/<slug>/`.

| Поле | Ключ | Тип |
| --- | --- | --- |
| Назва | `title` | рядок тексту |
| Адреса (slug) | назва файлу | рядок латиницею |
| Роль | `role` | рядок тексту |
| Рік | `year` | ціле число |
| Порядок | `order` | ціле число, без повторів |
| Теги | `tags` | список рядків |
| Короткий опис | `summary` | рядок тексту |
| Обкладинка | `cover` | картинка (WebP) |
| Опис обкладинки (alt) | `coverAlt` | рядок тексту |
| Текст кейсу | `content` | текст з форматуванням і картинками |
| Чернетка | `draft` | галочка |
| Картинка для шерингу (OG) | `ogImage` | картинка (JPG або PNG, 1200×630) |

Keystatic не перевіряє, чи повторюється «Порядок»: за цим треба стежити самостійно.

## Файли

- `keystatic.config.ts` — поля колекції й GitHub-режим і умова, коли адмінка доступна (`showAdminUI`)
- `src/app/keystatic/` — сторінка адмінки
- `src/app/api/keystatic/[...params]/route.ts` — вхід через GitHub
- `next.config.ts` — адреси без `/` у кінці, бо Keystatic інших не розуміє
