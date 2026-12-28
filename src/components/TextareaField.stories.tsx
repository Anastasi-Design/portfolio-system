import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TextareaField } from "./TextareaField";

const meta = {
  title: "Components/TextareaField",
  component: TextareaField,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Багаторядкове текстове поле форми з підписом над ним. Стилі й стани такі самі, як у \`FormField\`.

**Параметри**

| Проп | Тип | За замовчуванням |
| --- | --- | --- |
| \`label\` | \`string\` | — (обов'язковий) |
| \`size\` | \`"md" \| "sm"\` | \`"md"\` |
| \`rows\` | \`number\` | \`4\` |
| \`error\` | \`boolean\` | \`false\` |
| \`errorMessage\` | \`string\` | — |
| \`disabled\` | \`boolean\` | \`false\` |
| \`defaultValue\` | \`string\` | — (стандартний проп \`<textarea>\`, демонструє стан «заповнене») |

**Варіанти і стани**

- Розмір: \`md\` — текст \`text-body\`, відступи \`px-4 py-3\`; \`sm\` — компактний: текст \`text-small\` (підпис, поле й помилка), відступи \`px-3 py-2\`. Для форм у кілька полів (наприклад, форма зв'язку на головній).
- Підпис (\`label\`) завжди над полем. Висота — \`rows\` рядків, користувач може розтягнути поле вниз.
- default: межа \`ink-muted\` (контраст із \`surface\` ≈ 5,6:1, ≥ 3:1), фон \`surface\`.
- hover: межа темніє до \`ink\`.
- focus: межа \`ink\` і контур \`outline-ink\` з відступом; видно і після Tab, і після кліку.
- active (натискання): межа \`ink\`, фон ледь темніє до \`canvas\`.
- Перехід між станами — 200 мс, розмір поля не змінюється.
- заповнене: поле з текстом (\`defaultValue\`) — власного стилю не має.
- помилка: межа \`danger\` лишається в усіх станах, під полем — текст помилки кольором \`danger\` з іконкою поруч. Іконка й колір не єдина ознака: завжди є текст.
- disabled: межа лишається \`ink-muted\` (не \`line\`), фон \`surface\`, текст \`ink-muted\`, курсор \`not-allowed\`.

**Токени**: \`text-body\` (\`md\`), \`text-small\` (\`sm\`), \`rounded-control\`, \`ink-muted\`, \`surface\`, \`canvas\`, \`ink\`, \`danger\`.

**Коли використовувати**: вільний текст у кілька речень (опис проєкту, повідомлення). **Коли ні**: короткий однорядковий ввід — для цього є \`FormField\`.

\`\`\`tsx
<TextareaField label="What’s your project about?" placeholder="Tell me a little about your project" />
<TextareaField label="Message" error errorMessage="Напишіть кілька слів про проєкт" />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    size: { control: "inline-radio", options: ["md", "sm"] },
    defaultValue: { control: "text" },
    rows: { control: { type: "number", min: 2, max: 10 } },
    error: { control: "boolean" },
    errorMessage: { control: "text" },
    disabled: { control: "boolean" },
    label: { table: { disable: true } },
    placeholder: { table: { disable: true } },
  },
  args: {
    size: "md",
    label: "What’s your project about?",
    placeholder: "Tell me a little about your project",
    defaultValue: "",
    rows: 4,
    error: false,
    errorMessage: "Напишіть кілька слів про проєкт",
    disabled: false,
  },
  render: (args) => (
    <TextareaField key={String(args.defaultValue ?? "")} {...args} />
  ),
} satisfies Meta<typeof TextareaField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
