"use server";

import { CONTACT_EMAIL } from "@/lib/contacts";

export interface ContactState {
  status: "idle" | "success" | "error";
  /** Загальна помилка відправлення (не конкретного поля). */
  message?: string;
  fieldErrors?: { name?: string; email?: string };
  /** Введене користувачем: повертається при помилці, щоб не вводити знову. */
  values?: { name: string; email: string; project: string };
}

const SEND_ERROR = `Something went wrong. Please email me at ${CONTACT_EMAIL}`;

function text(formData: FormData, key: string, maxLength: number) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

/** Надсилає заявку з форми листом через Resend (https://resend.com). */
export async function sendContactForm(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // приховане поле-пастка: людина його не бачить, заповнюють лише боти
  if (text(formData, "extra", 100)) return { status: "success" };

  const values = {
    name: text(formData, "name", 100).replace(/\s+/g, " "),
    email: text(formData, "email", 254),
    project: text(formData, "project", 5000),
  };

  const fieldErrors: ContactState["fieldErrors"] = {};
  if (!values.name) fieldErrors.name = "Please enter your name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    fieldErrors.email = "Please enter a valid e-mail";
  }
  if (fieldErrors.name || fieldErrors.email) {
    return { status: "error", fieldErrors, values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set");
    return { status: "error", message: SEND_ERROR, values };
  }

  const sentAt = new Intl.DateTimeFormat("uk-UA", {
    dateStyle: "long",
    timeStyle: "medium",
    timeZone: "Europe/Kyiv",
  }).format(new Date());

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        // тестовий відправник Resend: надсилає лише на пошту власниці акаунта,
        // тому акаунт Resend має бути зареєстрований на CONTACT_EMAIL
        from: "Anastasi-Design <onboarding@resend.dev>",
        to: [CONTACT_EMAIL],
        reply_to: values.email,
        subject: `Нова заявка з сайту: ${values.name}`,
        text: [
          `Ім'я: ${values.name}`,
          `E-mail: ${values.email}`,
          `Про проєкт: ${values.project || "—"}`,
          "",
          `Надіслано: ${sentAt} (за Києвом)`,
          "Форма на https://anastasi-design.gallery",
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error("Resend error", response.status, await response.text());
      return { status: "error", message: SEND_ERROR, values };
    }
  } catch (error) {
    console.error("Resend request failed", error);
    return { status: "error", message: SEND_ERROR, values };
  }

  return { status: "success" };
}
