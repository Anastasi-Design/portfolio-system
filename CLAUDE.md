@AGENTS.md

# Стек

- Next.js (App Router)
- TypeScript
- Tailwind CSS

# Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт (Vercel деплоїть кожен пуш автоматично), тому перед пушем завжди питай мене.

# Токени

Оголошені в `@theme` у `src/app/globals.css`. Стандартні шкали Tailwind для кольорів, розмірів тексту й радіусів скинуто (`--color-*: initial`, `--text-*: initial`, `--radius-*: initial`) — є тільки токени нижче.

- Кольори (`--color-*`): `canvas`, `surface`, `line`, `accent`, `ink`, `ink-muted`, `danger`.
- Розміри тексту (`--text-*`, кожен з парами `--line-height`, `--letter-spacing`, `--font-weight`): `body` (30px), `lead` (35px), `caption` (40px), `display` (60px).
- Радіуси (`--radius-*`): `control` (кнопки, поля), `card` (картки) — обидва 0, бо кути в макеті прямі.
- Пропорції (`--aspect-*`): `illustration` (584/427) — додається до стандартних пропорцій Tailwind, вони не скинуті. Токена `aspect-cover` поки немає: на макеті ще не було обкладинки картки, додамо, коли з'явиться приклад.
- `--spacing-section` (109px) — лише для розмітки сторінок (відступ між великими секціями), не для компонентів. Інші відступи окремих токенів не мають — беремо кроки Tailwind 8/12/16/24/32 (`p-2`, `p-3`, `p-4`, `p-6`, `p-8`).
- Шрифти підключені через `next/font` у `src/app/fonts.ts` (`subsets: ['latin', 'cyrillic']`), використані в `src/app/layout.tsx`: `--font-display` (Jersey 25), `--font-mono` (JetBrains Mono).

# Компоненти

- `Button` (`src/components/Button.tsx`) — кнопка дії (`primary`/`secondary`).
- `FormField` (`src/components/FormField.tsx`) — текстове поле форми з підписом.
- `Navigation` (`src/components/Navigation.tsx`) — пункти меню сайту в шапці.
- `LanguageSwitch` (`src/components/LanguageSwitch.tsx`) — перемикач мови сайту UA/EN у шапці.

Деталі кожного — у його Storybook docs.

# Правила

Заповнимо далі.

# Посилання

- План сайту: [docs/plan-sajtu-portfolio.html](docs/plan-sajtu-portfolio.html)
