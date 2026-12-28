import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Кнопка дизайн-системи — основний спосіб викликати дію на екрані (наприклад, «CONTACT ME»).

**Параметри**

| Проп | Тип | За замовчуванням |
| --- | --- | --- |
| \`variant\` | \`"primary" \| "secondary"\` | \`"primary"\` |
| \`size\` | \`"md" \| "lg"\` | \`"md"\` |
| \`disabled\` | \`boolean\` | \`false\` |
| \`disabledReason\` | \`string\` | \`"Кнопка тимчасово недоступна."\` |
| \`href\` | \`string\` | — (без нього рендериться \`<button>\`) |

**Варіанти і стани**

- \`primary\` — залита \`accent\`, текст \`ink\` (контраст ≈ 8,2:1). Для головної дії на екрані.
- \`secondary\` — без заливки, межа \`ink-muted\` (контраст із \`canvas\` ≈ 5,5:1, ≥ 3:1). Для другорядної дії поруч із головною.

| Стан | \`primary\` | \`secondary\` |
| --- | --- | --- |
| default | заливка \`accent\`, межі не видно | межа \`ink-muted\` |
| hover (наведення) | з'являється межа \`ink\`, \`opacity-90\` | межа темніє до \`ink\` |
| focus (фокус з клавіатури) | контур \`outline-ink\` з відступом | так само |
| active (натискання) | межа \`ink\`, \`opacity-80\`, кнопка трохи стискається (\`scale-97\`) | межа \`ink\`, \`scale-97\` |
| disabled | \`surface\` / \`ink-muted\` + пояснення під кнопкою | так само |

- Перехід між станами — 200 мс (\`transition duration-200\`), лише засобами Tailwind, без GSAP. Розмір і місце кнопки в розкладці не змінюються: стискання — це \`scale\`, сусідні елементи не зсуваються.
- hover працює лише там, де є курсор; на сенсорному екрані відгук дає active.
- focus: контур видно одразу, без плавної появи, і лише з клавіатури (\`focus-visible\`), після кліку мишею його немає. Контраст ≥ 3:1 на будь-якому фоні сторінки.
- Контраст тексту \`primary\` із заливкою: default ≈ 8,2:1, hover ≈ 7,6:1, active ≈ 6,1:1 — усюди ≥ 4,5:1.
- Якщо в системі ввімкнено «Зменшити рух», кнопка не стискається (\`motion-safe\`), межа й прозорість змінюються як звичайно.
- disabled: \`aria-disabled\`, а не атрибут \`disabled\` — кнопка лишається у фокусі з клавіатури, клік ігнорується. Візуально — \`surface\` / \`ink-muted\`. Під кнопкою зʼявляється пояснення (\`disabledReason\`), звʼязане через \`aria-describedby\`. Цей стан не повинен бути останньою дією користувача без пояснення — завжди передавай \`disabledReason\`, якщо кнопка може бути вимкнена.

**Токени**: \`font-display\`, \`text-body\`, \`rounded-control\`, \`accent\`, \`ink\`, \`ink-muted\`, \`surface\`. Розмір тексту кнопки не змінюється між \`md\` і \`lg\` — токена для окремого «великого» розміру тексту кнопки немає, різниця лише в полях (\`px\`/\`py\`).

**Як побачити стани тут**: наведи курсор, натисни й потримай кнопку миші, пройди клавішею Tab. \`disabled\` вмикається в Controls.

**Коли використовувати**: для дії на поточному екрані (відправити форму) — без \`href\`, рендериться \`<button>\`. Для переходу на іншу сторінку чи зовнішній ресурс (наприклад, Telegram) передай \`href\` — рендериться \`<a>\` з тими самими класами, стилі й стани не відрізняються.

\`\`\`tsx
<Button variant="primary" size="lg" href="https://t.me/your_handle">CONTACT ME</Button>
<Button variant="secondary" onClick={openForm}>ABOUT ME</Button>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary"] },
    size: { control: "select", options: ["md", "lg"] },
    disabled: { control: "boolean" },
    href: { control: "text" },
  },
  args: {
    children: "CONTACT ME",
    variant: "primary",
    size: "md",
    disabled: false,
    href: undefined,
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
