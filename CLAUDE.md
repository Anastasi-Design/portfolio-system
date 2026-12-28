@AGENTS.md

# Проєкт і стек

UI/UX-портфоліо (Anastasi-Design): дизайнерка мобільних інтерфейсів показує навчальні кейси, спосіб роботи й орієнтовні ціни. Сайт двомовний (UA/EN).

- Next.js (App Router)
- TypeScript
- Tailwind CSS v4 (токени оголошені в `@theme`, стандартні шкали кольорів/тексту/радіусів скинуті)
- GSAP (`gsap`, `@gsap/react`) — усі анімації сайту
- Storybook — документація дизайн-системи окремо від сайту
- Keystatic — адмінка кейсів у GitHub-режимі (`/keystatic`, локально й на живому сайті): «Зберегти» створює коміт у репозиторії, тому перед роботою роби `git pull`
- Деплой на Vercel

# Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт (Vercel деплоїть кожен пуш автоматично), тому перед пушем завжди питай мене.

# Кольори

Токени `--color-*` у `@theme` (`src/app/globals.css`). Стандартна палітра Tailwind скинута (`--color-*: initial`) — існують тільки ці кольори.

| Токен | Клас (приклад) | Для чого |
| --- | --- | --- |
| `canvas` | `bg-canvas` | фон сторінки |
| `surface` | `bg-surface` | картки, поля форми |
| `line` | `border-line` | декоративні лінії й рамки карток |
| `accent` | `bg-accent` | акцент (активний стан, головна дія) |
| `ink` | `text-ink` | основний текст |
| `ink-muted` | `text-ink-muted` | приглушений текст; також межа поля й кнопки без заливки (не `line`) |
| `danger` | `text-danger`, `border-danger` | помилка |

# Типографіка

Токени `--text-*` у `@theme`, кожен з парами `--line-height`, `--letter-spacing`, `--font-weight`. Стандартна шкала Tailwind скинута (`--text-*: initial`).

| Токен | Клас | Розмір | Line-height |
| --- | --- | --- | --- |
| `small` | `text-small` | 16px | 24px |
| `body` | `text-body` | 30px | normal |
| `lead` | `text-lead` | 35px | 38px |
| `caption` | `text-caption` | 40px | normal |
| `display` | `text-display` | 60px | 54px |

Шрифти підключені через `next/font` у `src/app/fonts.ts`, застосовані в `src/app/layout.tsx`:

- `--font-display` (клас `font-display`) — Jersey 25. Тільки субсет `latin` — у шрифту немає `cyrillic`, кирилиця показується запасним шрифтом.
- `--font-mono` (клас `font-mono`) — JetBrains Mono, субсети `latin` і `cyrillic`.

Клас розміру (`text-display`) не задає шрифт — завжди додавай `font-display` або `font-mono` поруч, наприклад `font-display text-display`.

# Відступи, радіуси й пропорції

- Радіуси (`--radius-*`): `rounded-control` (кнопки, поля), `rounded-card` (картки) — обидва 0px, бо кути в макеті прямі. Стандартна шкала Tailwind скинута.
- Пропорції (`--aspect-*`): `aspect-illustration` (584/427), `aspect-cover` (550/328, обкладинка картки кейсу). Стандартні пропорції Tailwind не скинуті, ними теж можна користуватись.
- `--spacing-section` (108px, клас `gap-section`/`p-section` тощо) — лише для розмітки сторінок (відступ між великими секціями), не для компонентів.
- `--container-page` (1383px, клас `max-w-page`) — ширина контенту сторінки. Як і `--spacing-section`, це токен розкладки: лише для розмітки сторінок (`src/app/`), не для компонентів.
- `min-h-first-screen` (утиліта в `globals.css`) — висота першого екрана сторінки: екран мінус шапка з layout (`--header-height`). Лише для розмітки сторінок.
- Відступи в компонентах (`p`, `gap`, `px`, `py` тощо) — тільки кроки Tailwind 8/12/16/24/32px, тобто класи `p-2`, `p-3`, `p-4`, `p-6`, `p-8`. Інших чисел (наприклад `p-5`, `gap-1`, `px-10`) немає.

# Компоненти

Лежать у `src/components/`, кожен має історію й docs у Storybook (`<Компонент>.stories.tsx` поруч із компонентом).

- **Button** (`Button.tsx`) — кнопка дії. Пропи: `variant` (`primary` — залита `accent`; `secondary` — межа `ink-muted`, без заливки), `size` (`md`/`lg`), `href` (якщо передано — рендериться `<a>` замість `<button>`, для переходу на іншу сторінку чи зовнішній ресурс), `disabled`/`disabledReason`. Стани: default, hover (межа `ink`, для `primary` ще `opacity-90`), focus (`outline-ink`), active (`scale-97`, для `primary` ще `opacity-80`), disabled (`aria-disabled` + пояснення під кнопкою, не атрибут `disabled`).
- **FormField** (`FormField.tsx`) — текстове поле з підписом. Пропи: `label`, `size` (`md` — `text-body`; `sm` — компактний, `text-small`), `error`/`errorMessage`, `disabled`. Стани: default, hover (межа `ink`), focus (межа `ink`, `outline-ink`), active (фон `canvas`), error (межа `danger`, текст помилки з іконкою), disabled.
- **TextareaField** (`TextareaField.tsx`) — багаторядкове поле з підписом (опис проєкту, повідомлення); виглядає як FormField. Пропи: `label`, `size` (`md`/`sm`, як у FormField), `rows` (за замовчуванням 4), `error`/`errorMessage`, `disabled`. Стани: default, hover, focus, active, error, disabled — як у FormField.
- **Navigation** (`Navigation.tsx`) — пункти меню в шапці. Пропи: `items` (`label`, `href`, `mobileOnly` — пункт лише в меню-бургері, до 1024), `activeHref`. Поле натискання пункту — не менше 44 px заввишки (`min-h-11`). Пункти в рядок від 1024 px (`lg:`); на 375 і 768 згортається в кнопку-бургер без тексту й без контуру (`Button variant="secondary"` з прозорою межею, hover — фон `surface`, без контуру фокусу навіть з клавіатури — свідомий виняток із правила про стан focus; іконка з трьох ліній, відкрите меню — хрестик; `aria-label` «Відкрити меню»/«Закрити меню»). Стани: default (`ink-muted`), hover (`surface`/`ink`), focus (`outline-ink`), активний пункт (`ink` + підкреслення + `aria-current`).
- **Card** (`Card.tsx`) — картка кейсу: обкладинка-посилання на сторінку кейсу (з них складається карусель «My works»). Пропи: `href`, `image` (імпорт із `src/assets/`), `alt` (називає кейс — це назва посилання), `disabled`/`disabledReason`, `sizes`, `className` (ширина задається розкладкою). Обкладинка обрізається під `aspect-cover`, рамка `border-3`. Стани: default (рамка `ink`), hover (рамка `accent`, обкладинка трохи збільшується), focus (як hover + `outline-ink`), active (`scale-98`), disabled (`aria-disabled`, рамка `ink-muted`, приглушена обкладинка + пояснення під карткою).
- **ContactForm** (`ContactForm.tsx`) — форма заявки (Name, E-Mail, опис проєкту, Send, колаж і підпис «I’ll reply in 2-3 days!»). Один компонент для головної (`#contact`) і `/contact`; секції, `id` і заголовка в ньому немає. Пропи: `action` (серверна дія `sendContactForm`). Стани: default, надсилання («Sending…», `aria-busy`), успіх, помилка відправлення (введене лишається), помилки полів.
- **LanguageSwitch** (`LanguageSwitch.tsx`) — перемикач мови UA/EN. Пропи: `value` (`"UA" | "EN"`), `onChange`. Стани: активний варіант (`bg-accent`, `aria-pressed`), неактивний (`ink-muted`), hover, focus.

# Анімації

Перед будь-якою роботою з рухом (анімація, hover, перехід, нова сторінка чи секція) відкрий скіл `project-motion` ([.claude/skills/project-motion/SKILL.md](.claude/skills/project-motion/SKILL.md)): там правила руху цього проєкту з прикладами. Він доповнює скіли `gsap-*`; якщо вони розходяться, діє `project-motion`.

Для анімацій використовуємо GSAP. Інших бібліотек анімацій не додавати. Стани кнопок, полів і карток (hover, focus, active) — лише на класах Tailwind: `transition` із `duration-200` (збільшення обкладинки — `duration-300`), зміна розміру — тільки через `scale` з `motion-safe:`.

- `src/lib/gsap.ts` — спільне налаштування: тут реєструються плагіни. `gsap`, `useGSAP`, `ScrollTrigger` і `SplitText` імпортуй лише звідси (`@/lib/gsap`), не напряму з пакетів.
- `src/components/animations/` — код самих анімацій: один файл — один ефект (поява блоку при скролі, послідовна поява карток). Це клієнтські обгортки (`"use client"`), у які секція загортає свій вміст; сама секція лишається серверною.
- `FirstScreen` (`src/components/animations/FirstScreen.tsx`) — поява першого екрана на кожній сторінці: мітка, заголовок по словах, текст, кнопки, фото згори вниз; разом до 1,5 с, при кожному відкритті сторінки. Нова сторінка загортає свій перший екран у `<FirstScreen>` і позначає елементи атрибутом `data-intro="label | title | text | action | photo | card"`; яких немає — пропускає. `Button` познач на обгортці (`<div data-intro="action">`), бо в неї свій `transition-opacity`. До старту елементи ховає CSS у `globals.css` — щоб екран не блимав.
- `ScrollReveal` (`src/components/animations/ScrollReveal.tsx`) — рух при скролі. Кожна секція нижче першого екрана лежить у `<ScrollReveal>`, а її елементи позначені `data-reveal`: `title` (заголовок по словах), `text`, `item`, `card` (абзац, рядок списку, картка — по черзі), `photo` (обгортка навколо `Image`: розкривається й трохи рухається за скролом). Одна поява — 500–800 мс, один раз. Самі рухи — в `reveal.ts`. Щоб картки різної висоти в ряду виходили зліва направо, познач їхню обгортку `data-reveal-group`. `Button` і тут познач на обгортці.
- `SectionLine` — лінія `accent` під секцією (замість `border-b-8`), усередині `ScrollReveal` малюється зліва направо.
- `ScrollRefresh` — стоїть один раз у layout, перераховує місця появ, коли змінилась висота сторінки.
- Перехід між сторінками — crossfade 250 мс засобами браузера (`@view-transition` у `src/app/(site)/page-transition.css`), без GSAP. Файл підключає лише `(site)/layout.tsx`: не перенось його в `globals.css`, бо зачепить `/keystatic`. Посилання між сторінками пиши звичайним `<a>`, не `Link` із `next/link` — з ним перетікання немає.
- Після зміни анімацій перевір «прогорни → перейди (меню, логотип, футер) → повернись → прогорни ще раз» локально, а після пушу й на живому сайті: перший екран грає щоразу, жоден блок не лишається прихованим.
- Анімацію запускай у `useGSAP()` зі `scope` на обгортку: хук сам прибирає її при переході на іншу сторінку.
- Анімуй лише `transform` (`x`, `y`, `scale`) і `opacity`/`autoAlpha`, а для розкриття фото — `clip-path`; не розміри й відступи: інакше сторінка стрибає (CLS).
- Вміст, схований до появи, має з'явитися й без скрипта (запасний показ через 3 с у `globals.css`), а в `ScrollReveal` ховається через `opacity`, не `visibility`, щоб лишатись доступним з клавіатури. Вихід першого екрана не подовжуй понад 1,5 с: він відсуває LCP.
- **«Зменшити рух» у системі (`prefers-reduced-motion: reduce`)**: комусь рух на екрані шкодить, тому для них сайт не рухається. Прибираємо зсуви (`x`, `y`), масштабування (`scale`), розкриття (`clip-path`), малювання ліній і рух фото за скролом; лишаємо плавне проявлення (`opacity`), зміну кольорів і crossfade між сторінками. Нову анімацію роби одразу у двох варіантах: у GSAP — `gsap.matchMedia().add(motionQueries, …)` із `reveal.ts` і гілка `context.conditions.reduced` лише з `opacity`; у Tailwind — `scale` тільки з `motion-safe:`. Перевіряй обидва режими.
- Після нової анімації на головній повтори замір із [docs/performance.md](docs/performance.md) (після публікації).

# Правила

- Кольори, розміри тексту, радіуси й пропорції — тільки з токенів вище. Нових кольорів не додавати.
- Класів, яких немає в `@theme`, не використовувати: стандартні класи Tailwind поза системою (`text-white`, `bg-black`, `text-sm`, `rounded-lg` тощо) після скидання шкал мовчки не працюють.
- Довільні значення в квадратних дужках заборонені: `p-[13px]`, `h-[150px]`, `text-[#b792e2]` тощо.
- Відступи в компонентах — тільки кроки 8/12/16/24/32px (`p-2`/`p-3`/`p-4`/`p-6`/`p-8`). Токени розкладки сторінки (`--spacing-section`, `--container-page`) — тільки на сторінках, не в компонентах.
- Для екрана чи компонента спершу бери готовий компонент зі списку вище, а не пиши заново. Якщо потрібного компонента немає — не вигадуй його, спитай.
- Кожен інтерактивний елемент має стани `default`, `hover`, `focus`, `active`, `disabled`; поле форми — ще й `error`.
- Вимкнена кнопка позначається через `aria-disabled` з поясненням (`disabledReason`), а не атрибутом `disabled` — лишається доступною для фокусу з клавіатури.
- Картинки лежать у `src/assets/` і імпортуються (`import img from "@/assets/..."`), не підключаються рядковим шляхом із `public/`.
- Змінив пропси, варіанти чи стани компонента — онови його історію (`.stories.tsx`) і docs у тому самому кроці.
- Ширини екрана в класах Tailwind: 375 — без префікса, 768 — `md:`, 1024 — `lg:`, 1440 — `xl:` (діє від 1280). `sm:` і `2xl:` не використовувати.
- Секції сторінок лежать у `src/components/sections/` (один файл — одна секція). Це не компоненти дизайн-системи: історій і docs у Storybook вони не потребують.
- Шапка і футер — лише в `src/app/(site)/layout.tsx`, сторінки їх не повторюють. Нові сторінки сайту створюй у `src/app/(site)/`; поза нею — тільки адмінка `/keystatic`.
- Контент кейсів — у колекції Work: `src/content/work/<slug>.mdoc`, картинки в `src/assets/works/<slug>/`. Поля описані в `keystatic.config.ts`. На сторінках бери кейси лише через `src/lib/works.ts`: там відсіюються чернетки.
- Кожна сторінка експортує свої метадані через `pageMetadata()` із `src/lib/metadata.ts` (заголовок вкладки, опис, назва для шерингу).

# Посилання

- План сайту (сторінки: адреса, призначення, опис, стан): [docs/plan-sajtu-portfolio.html](docs/plan-sajtu-portfolio.html)
- Опис головної (секції, id, поведінка на 375/768/1024/1440): [docs/homepage.md](docs/homepage.md)
- Спільне для всіх сторінок (шапка, футер, обгортка в layout): [docs/layout.md](docs/layout.md)
- Опис сторінки «Про мене» (`/about`): [docs/about.md](docs/about.md)
- Опис сторінки «Контакти» (`/contact`): [docs/contact.md](docs/contact.md)
- Опис сторінок робіт (`/work`, `/work/<slug>`), чернетки: [docs/work.md](docs/work.md)
- Адмінка кейсів Keystatic (`/keystatic`, вхід через GitHub, ключі): [docs/keystatic.md](docs/keystatic.md)
- Швидкість головної (заміри на Mobile, точка відліку до анімацій): [docs/performance.md](docs/performance.md)
- Storybook (документація дизайн-системи): `npm run storybook` → http://localhost:6006. Сторінка токенів — `src/foundations/Tokens.mdx` (Foundations/Tokens).
