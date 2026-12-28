import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

const meta = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Текстове поле форми з підписом над ним.

**Параметри**

| Проп | Тип | За замовчуванням |
| --- | --- | --- |
| \`label\` | \`string\` | — (обов'язковий) |
| \`size\` | \`"md" \| "sm"\` | \`"md"\` |
| \`error\` | \`boolean\` | \`false\` |
| \`errorMessage\` | \`string\` | — |
| \`disabled\` | \`boolean\` | \`false\` |
| \`defaultValue\` | \`string\` | — (стандартний проп \`<input>\`, демонструє стан «заповнене») |

**Варіанти і стани**

- Розмір: \`md\` — текст \`text-body\`, відступи \`px-4 py-3\`; \`sm\` — компактний: текст \`text-small\` (підпис, поле й помилка), відступи \`px-3 py-2\`. Для форм у кілька полів (наприклад, форма зв'язку на головній).
- Підпис (\`label\`) завжди над полем.
- default: межа \`ink-muted\` (контраст із \`surface\` ≈ 5,6:1, ≥ 3:1), фон \`surface\`.
- hover: межа темніє до \`ink\`.
- focus: межа \`ink\` і контур \`outline-ink\` з відступом (контраст ≥ 3:1 на будь-якому фоні сторінки). У полі контур видно і після Tab, і після кліку: так браузери показують, куди піде текст.
- active (натискання): межа \`ink\`, фон ледь темніє до \`canvas\`.
- Перехід між станами — 200 мс, розмір поля не змінюється.
- заповнене: поле з текстом (\`defaultValue\`) — власного стилю не має, показує звичайний \`default\`/\`hover\`/\`focus\` зі значенням усередині.
- помилка: межа \`danger\` лишається в усіх станах, focus і active працюють як звичайно (контраст із \`surface\` ≈ 6,5:1), під полем — текст помилки кольором \`danger\` (контраст із \`canvas\` ≈ 6,3:1) з іконкою помилки поруч. Іконка й колір не єдина ознака: завжди є текст.
- disabled: межа лишається \`ink-muted\` (не \`line\`), фон \`surface\`, текст \`ink-muted\`, курсор \`not-allowed\`.

**Токени**: \`text-body\` (\`md\`), \`text-small\` (\`sm\`), \`rounded-control\`, \`ink-muted\`, \`surface\`, \`canvas\`, \`ink\`, \`danger\`.

**Коли використовувати**: короткий однорядковий ввід у формі (ім'я, email тощо). **Коли ні**: для багаторядкового тексту — для цього є \`TextareaField\`.

\`\`\`tsx
<FormField label="Email" placeholder="you@example.com" />
<FormField label="Email" error errorMessage="Введіть коректний email" />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    size: { control: "inline-radio", options: ["md", "sm"] },
    defaultValue: { control: "text" },
    error: { control: "boolean" },
    errorMessage: { control: "text" },
    disabled: { control: "boolean" },
    label: { table: { disable: true } },
    placeholder: { table: { disable: true } },
  },
  args: {
    size: "md",
    label: "Email",
    placeholder: "you@example.com",
    defaultValue: "",
    error: false,
    errorMessage: "Введіть коректний email",
    disabled: false,
  },
  render: (args) => <FormField key={String(args.defaultValue ?? "")} {...args} />,
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
