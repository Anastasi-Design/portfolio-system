import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const items = [
  { label: "MY WORKS", href: "/#works" },
  { label: "ABOUT ME", href: "/about" },
  { label: "CONTACT ME", href: "/contact", mobileOnly: true },
];

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Навігація сайту — пункти меню в рядок від 1024 px (\`lg:\`), на вужчому екрані згорнуті в кнопку-бургер.

**Параметри**

| Проп | Тип | За замовчуванням |
| --- | --- | --- |
| \`items\` | \`{ label: string; href: string; mobileOnly?: boolean }[]\` | — (обов'язковий) |
| \`activeHref\` | \`string\` | — |

**Варіанти і стани**

- default: пункт меню — \`ink-muted\`. Поле натискання пункту — не менше 44 px заввишки (\`min-h-11\`), бургера — 76×52 px.
- \`mobileOnly\`: пункт є лише в меню-бургері (до 1024 px), у рядку від 1024 його немає — там цю роль виконує окремий елемент шапки (на сайті — кнопка «CONTACT ME»).
- hover: текст темнішає до \`ink\`, з'являється фон \`surface\`.
- focus: чіткий контур \`outline-ink\` з відступом, видимий лише з клавіатури (контраст ≥ 3:1).
- активний пункт (\`activeHref\`): колір \`ink\` і підкреслення — позначка не лише кольором, ще й \`aria-current="page"\` для читачів екрана.
- вузький екран (до 1024 px, тобто до брейкпоінта \`lg:\`; на 375 і 768): меню згортається у кнопку-бургер без тексту й без контуру (компонент \`Button\`, \`variant="secondary"\` з прозорою межею; іконка з трьох ліній, коли меню відкрите — хрестик). Hover — фон \`surface\`. Контуру фокусу в бургера немає навіть з клавіатури (рішення дизайнерки, виняток із правила про стан focus). Назва для читачів екрана — \`aria-label\` «Відкрити меню» / «Закрити меню», стан — \`aria-expanded\`. Відкрите меню — абсолютно позиційована панель поверх контенту (\`position: absolute\`, \`top-full\`, вирівняна по правому краю кнопки, ширина за вмістом), сторінку вниз не зсуває. Закривається клавішею Escape або кліком на пункт меню.

**Токени**: \`font-display\`, \`text-body\`, \`rounded-control\`, \`ink\`, \`ink-muted\`, \`surface\`, \`line\`.

**Коли використовувати**: список посилань на розділи сайту в шапці. **Коли ні**: для дій на сторінці (відправити форму тощо) — для цього є \`Button\`.

\`\`\`tsx
<Navigation
  items={[
    { label: "MY WORKS", href: "/#works" },
    { label: "ABOUT ME", href: "/about" },
    { label: "CONTACT ME", href: "/contact", mobileOnly: true },
  ]}
  activeHref="/about"
/>
\`\`\`

Вузький екран перевіряй через Viewport у тулбарі Storybook.
`,
      },
    },
  },
  argTypes: {
    activeHref: {
      control: "select",
      options: [undefined, ...items.map((item) => item.href)],
    },
    items: { table: { disable: true } },
  },
  args: {
    items,
    activeHref: "/about",
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
