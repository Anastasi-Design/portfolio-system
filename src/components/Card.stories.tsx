import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Card } from "./Card";
import lingoMeter from "@/assets/works/lingo-app/cover.webp";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Картка кейсу — обкладинка-посилання на сторінку кейсу. На головній з таких карток складається карусель «My works» (секція \`works\`).

**Параметри**

| Проп | Тип | За замовчуванням |
| --- | --- | --- |
| \`href\` | \`string\` | — (обов'язковий) |
| \`image\` | імпорт картинки з \`src/assets/\` | — (обов'язковий) |
| \`alt\` | \`string\` | — (обов'язковий) |
| \`disabled\` | \`boolean\` | \`false\` |
| \`disabledReason\` | \`string\` | \`"Кейс ще готується."\` |
| \`sizes\` | \`string\` | \`"100vw"\` |
| \`className\` | \`string\` | — (ширина в розкладці) |

**Стани**

- default: рамка \`ink\`, обкладинка обрізана під \`aspect-cover\`.
- hover: рамка стає \`accent\` (200 мс), обкладинка трохи збільшується всередині рамки (300 мс).
- focus: те саме, що hover, і контур \`outline-ink\` з відступом; лише з клавіатури (\`focus-visible\`).
- active (натискання): рамка \`accent\`, картка трохи стискається (\`scale-98\`), сусіди не зсуваються.
- «Зменшити рух» у системі: обкладинка не збільшується, картка не стискається, рамка й контур змінюються.
- disabled: \`aria-disabled\`, а не атрибут — картка лишається у фокусі, клік ігнорується. Рамка \`ink-muted\`, обкладинка приглушена, під карткою пояснення (\`disabledReason\`, \`font-mono text-small\`), звʼязане через \`aria-describedby\`.

**Токени**: \`rounded-card\`, \`aspect-cover\`, \`ink\`, \`accent\`, \`ink-muted\`, \`surface\`, \`font-mono\`, \`text-small\`.

**Коли використовувати**: щоб показати кейс обкладинкою і повести на його сторінку. Текст кейсу (назва, підпис) — частина обкладинки, тому \`alt\` має його називати: це назва посилання для скрінрідера. Не використовуй для дії на поточному екрані — для цього \`Button\`. Ширину картці задає розкладка через \`className\` (наприклад, \`w-full lg:w-2/5\`), висота — від \`aspect-cover\`.

\`\`\`tsx
import cover from "@/assets/works/lingo-app/cover.webp";

<Card
  href="/cases/lingo-meter"
  image={cover}
  alt="Lingo Meter — learning languages app"
  sizes="(min-width: 1024px) 40vw, 100vw"
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    href: { control: "text" },
    alt: { control: "text" },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
    image: { control: false },
  },
  args: {
    href: "#",
    image: lingoMeter,
    alt: "Lingo Meter — learning languages app",
    disabled: false,
    disabledReason: "Кейс ще готується.",
    className: "max-w-xl",
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
