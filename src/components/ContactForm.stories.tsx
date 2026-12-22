import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ContactForm, type ContactFormAction } from "./ContactForm";

type Outcome = "success" | "error" | "fieldErrors";

/** Імітація серверної дії: справжній лист з історії не надсилається. */
function fakeAction(outcome: Outcome): ContactFormAction {
  return async (_previous, formData) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const values = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      project: String(formData.get("project") ?? ""),
    };
    if (outcome === "success") return { status: "success" };
    if (outcome === "fieldErrors") {
      return {
        status: "error",
        values,
        fieldErrors: {
          name: "Please enter your name",
          email: "Please enter a valid e-mail",
        },
      };
    }
    return {
      status: "error",
      values,
      message: "Something went wrong. Please email me at me@anastasi-design.gallery",
    };
  };
}

const meta = {
  title: "Components/ContactForm",
  component: ContactForm,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
Форма заявки: поля **Name** (обов'язкове), **E-Mail** (обов'язкове), **What’s your project about?**, кнопка **Send**, паперовий колаж позаду і підпис «I’ll reply in 2-3 days!» зі стрілкою.

Один компонент на дві сторінки: головна (секція \`#contact\`) і \`/contact\`. Секції, \`id\` і заголовка в ньому немає — їх задає сторінка.

**Параметри**

| Проп | Тип | За замовчуванням |
| --- | --- | --- |
| \`action\` | \`(previous: ContactState, formData: FormData) => Promise<ContactState>\` | — (обов'язковий) |

На сайті \`action\` — серверна дія \`sendContactForm\` (\`src/app/actions.ts\`, лист через Resend). В історії — імітація; перемикач **outcome** обирає її результат.

**Стани**

- default: порожні поля (\`FormField\`/\`TextareaField\` розміру \`sm\`).
- надсилання: кнопка «Sending…», \`aria-busy\`, повторне натискання ігнорується.
- успіх: над кнопкою «Thank you! Your message has been sent.» (\`role="status"\`).
- помилка відправлення: над кнопкою текст кольором \`danger\`, введене лишається в полях.
- помилки полів: межа \`danger\` і текст помилки під Name / E-Mail.

**Поведінка на ширинах**: 375 — без колажу, форма на \`surface\`; від 768 — колаж позаду; від 1024 — колаж більший, поля лежать прямо на ньому; від 1280 — підпис праворуч біля кнопки.

**Токени**: \`surface\`, \`danger\`, \`text-small\`, \`text-caption\`, \`font-display\`, \`font-mono\`.

\`\`\`tsx
<ContactForm action={sendContactForm} />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    action: { table: { disable: true } },
  },
  args: {
    action: fakeAction("success"),
  },
} satisfies Meta<typeof ContactForm>;

export default meta;

type PlaygroundArgs = { outcome: Outcome };

export const Playground: StoryObj<PlaygroundArgs> = {
  argTypes: {
    outcome: {
      control: "inline-radio",
      options: ["success", "error", "fieldErrors"],
      description: "Що поверне імітація серверної дії після натискання Send",
    },
  },
  args: { outcome: "success" },
  render: ({ outcome }) => <ContactForm key={outcome} action={fakeAction(outcome)} />,
};
