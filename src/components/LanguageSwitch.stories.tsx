import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LanguageSwitch, type Locale } from "./LanguageSwitch";

const meta = {
  title: "Components/LanguageSwitch",
  component: LanguageSwitch,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Перемикач мови сайту — UA/EN у шапці.

**Параметри**

| Проп | Тип | За замовчуванням |
| --- | --- | --- |
| \`value\` | \`"UA" \| "EN"\` | — (обов'язковий) |
| \`onChange\` | \`(value: "UA" \| "EN") => void\` | — (обов'язковий) |

**Варіанти і стани**

- активний варіант: заливка \`accent\`, текст \`ink\` (контраст ≈ 8,2:1) і \`aria-pressed="true"\` — позначка не лише кольором.
- неактивний варіант: текст \`ink-muted\` (контраст із \`canvas\` ≈ 5,5:1, ≥ 3:1).
- hover (неактивний): текст темнішає до \`ink\`.
- focus: чіткий контур \`outline-ink\` з відступом, видимий лише з клавіатури (контраст ≥ 3:1 на будь-якому фоні сторінки).

**Токени**: \`font-display\`, \`text-body\`, \`rounded-control\`, \`accent\`, \`ink\`, \`ink-muted\`.

**Коли використовувати**: один перемикач мови сайту в шапці. **Коли ні**: для переходу між розділами сторінки — для цього є \`Navigation\`.

\`\`\`tsx
<LanguageSwitch value={locale} onChange={setLocale} />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    value: { control: "select", options: ["UA", "EN"] },
    onChange: { table: { disable: true } },
  },
  args: {
    value: "EN",
    onChange: () => {},
  },
  render: function Render(args) {
    const [value, setValue] = useState<Locale>(args.value);
    return (
      <LanguageSwitch key={args.value} {...args} value={value} onChange={setValue} />
    );
  },
} satisfies Meta<typeof LanguageSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
