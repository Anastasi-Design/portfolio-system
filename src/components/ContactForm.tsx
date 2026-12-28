"use client";

import Image from "next/image";
import { useActionState } from "react";
import { Button } from "./Button";
import { FormField } from "./FormField";
import { TextareaField } from "./TextareaField";
import paper from "@/assets/form/paper.png";
import arrow from "@/assets/form/arrow.svg";
import type { ContactState } from "@/app/actions";

export type ContactFormAction = (
  previous: ContactState,
  formData: FormData,
) => Promise<ContactState>;

export interface ContactFormProps {
  /** Серверна дія, що надсилає заявку. На сайті — `sendContactForm` із `src/app/actions.ts`; в історії Storybook — імітація. */
  action: ContactFormAction;
}

const initialState: ContactState = { status: "idle" };

/**
 * Форма заявки: поля Name, E-Mail, «What’s your project about?», кнопка Send,
 * паперовий колаж позаду (від 768) і підпис «I’ll reply in 2-3 days!».
 *
 * Один компонент для головної (`#contact`) і сторінки `/contact`. Секції, `id` і заголовка
 * в ньому немає — їх задає сторінка. Атрибути `data-reveal` вмикають появу полів по черзі,
 * коли форма стоїть усередині `ScrollReveal`; без нього (тут, у Storybook) форма видима одразу.
 *
 * Токени: `surface`, `danger`, `text-small`, `text-caption`, `font-display`, `font-mono`.
 *
 * ```tsx
 * <ContactForm action={sendContactForm} />
 * ```
 */
export function ContactForm({ action }: ContactFormProps) {
  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    // до 1280 підпис під формою; від 1280 — праворуч від форми біля кнопки, як у макеті (на 1024 збоку немає місця)
    <div className="flex w-full max-w-2xl flex-col items-center gap-8 text-center xl:relative">
      <div className="relative w-full">
        {/* колаж із паперу — лише декор позаду форми, від 768; на 375 форма без нього, щоб не тіснити поля.
            Від 1024 підкладки під формою немає: колаж більший, і поля лежать прямо на аркуші в клітинку, як у макеті */}
        <div data-reveal="item" className="pointer-events-none absolute inset-0 hidden md:block">
          <Image
            src={paper}
            alt=""
            className="h-full w-full scale-150 object-contain lg:scale-200"
            sizes="(min-width: 1024px) 1000px, (min-width: 768px) 1152px, 0px"
          />
        </div>

        <form
          action={formAction}
          // поки заявка надсилається, повторне натискання не створює другу
          onSubmit={(event) => {
            if (pending) event.preventDefault();
          }}
          className="relative flex flex-col items-center gap-6 bg-surface p-6 text-left md:p-8 lg:bg-transparent"
        >
          <div data-reveal="item" className="w-full">
            <FormField
              label="Name"
              size="sm"
              name="name"
              placeholder="Enter name"
              autoComplete="name"
              defaultValue={state.values?.name}
              error={Boolean(state.fieldErrors?.name)}
              errorMessage={state.fieldErrors?.name}
              required
            />
          </div>
          <div data-reveal="item" className="w-full">
            <FormField
              label="E-Mail"
              size="sm"
              name="email"
              type="email"
              placeholder="Enter E-Mail"
              autoComplete="email"
              defaultValue={state.values?.email}
              error={Boolean(state.fieldErrors?.email)}
              errorMessage={state.fieldErrors?.email}
              required
            />
          </div>
          <div data-reveal="item" className="w-full">
            <TextareaField
              label="What’s your project about?"
              size="sm"
              name="project"
              placeholder="Tell me a little about your project"
              defaultValue={state.values?.project}
            />
          </div>
          {/* пастка для ботів, людині не видно */}
          <input
            type="text"
            name="extra"
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <div data-reveal="item" className="flex w-full flex-col items-center">
            {/* результат відправлення — над кнопкою, бо від 1280 під нею лежить підпис «2-3 days»;
                блок є завжди, щоб скрінрідер озвучив зміну */}
            <div role="status" className="w-full text-center font-mono text-small">
              {!pending && state.status === "success" ? (
                <p className="pb-6">Thank you! Your message has been sent.</p>
              ) : null}
              {!pending && state.message ? (
                <p className="pb-6 text-danger">{state.message}</p>
              ) : null}
            </div>
            <Button
              type="submit"
              variant="primary"
              aria-busy={pending}
              className="w-full md:w-1/3 xl:w-1/4"
            >
              {pending ? "Sending…" : "Send"}
            </Button>
          </div>
        </form>
      </div>

      <div className="relative xl:absolute xl:right-0 xl:bottom-0 xl:translate-x-1/6">
        <div data-reveal="item" className="flex items-start gap-2">
          {/* від 1280 стрілка дзеркальна — вказує вгору-ліворуч, на форму. Текст по центру, але блок вужчий (max-w-60), а стрілка менша —
              так увесь рядок «2-3» лежить на аркуші колажу і стрілка не налазить на кнопку Send */}
          <Image
            src={arrow}
            alt=""
            className="h-auto w-16 shrink-0 xl:w-12 xl:-scale-x-100"
          />
          <p className="max-w-xs font-display text-caption xl:max-w-60">
            I’ll reply in 2-3 days!
          </p>
        </div>
      </div>
    </div>
  );
}
