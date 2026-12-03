import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const items = [
  { label: "MY WORKS", href: "#works" },
  { label: "ABOUT ME", href: "#about" },
];

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Навігація сайту — пункти меню, згорнуті в кнопку на вузькому екрані.

**Параметри**

| Проп | Тип | За замовчуванням |
| --- | --- | --- |
| \`items\` | \`{ label: string; href: string }[]\` | — (обов'язковий) |
| \`activeHref\` | \`string\` | — |

**Варіанти і стани**

- default: пункт меню — \`ink-muted\`.
- hover: текст темнішає до \`ink\`, з'являється фон \`surface\`.
- focus: чіткий контур \`outline-ink\` з відступом, видимий лише з клавіатури (контраст ≥ 3:1).
- активний пункт (\`activeHref\`): колір \`ink\` і підкреслення — позначка не лише кольором, ще й \`aria-current="page"\` для читачів екрана.
- вузький екран: меню згортається у вторинну кнопку (компонент \`Button\`, \`variant="secondary"\`). Відкрите меню — абсолютно позиційована панель поверх контенту (\`position: absolute\`, \`top-full\`), сторінку вниз не зсуває. Закривається клавішею Escape або кліком на пункт меню.

**Токени**: \`font-display\`, \`text-body\`, \`rounded-control\`, \`ink\`, \`ink-muted\`, \`surface\`, \`line\`.

**Коли використовувати**: список посилань на розділи сайту в шапці. **Коли ні**: для дій на сторінці (відправити форму тощо) — для цього є \`Button\`.

\`\`\`tsx
<Navigation
  items={[
    { label: "MY WORKS", href: "#works" },
    { label: "ABOUT ME", href: "#about" },
  ]}
  activeHref="#works"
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
    activeHref: "#works",
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
