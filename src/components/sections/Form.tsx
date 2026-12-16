"use client";

import Image from "next/image";
import type { FormEvent } from "react";
import { Button } from "../Button";
import { FormField } from "../FormField";
import { TextareaField } from "../TextareaField";
import paper from "@/assets/form/paper.png";
import arrow from "@/assets/form/arrow.svg";

export default function Form() {
  // куди надсилати форму, ще не вирішено (відкрите питання в docs/homepage.md);
  // поки браузер лише перевіряє обовʼязкові поля й формат email
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <section
      id="Form"
      aria-labelledby="form-title"
      className="flex flex-col items-center gap-8 text-center"
    >
      <h2 id="form-title" className="relative z-10 mb-8 font-display text-display">
        Let’s work together!
      </h2>

      {/* до 1280 підпис під формою; від 1280 — праворуч від форми біля кнопки, як у макеті (на 1024 збоку немає місця) */}
      <div className="flex w-full max-w-2xl flex-col items-center gap-8 xl:relative">
        <div className="relative w-full">
          {/* колаж із паперу — лише декор позаду форми, від 768; на 375 форма без нього, щоб не тіснити поля.
            Від 1024 підкладки під формою немає: колаж більший, і поля лежать прямо на аркуші в клітинку, як у макеті */}
          <Image
            src={paper}
            alt=""
            className="pointer-events-none absolute inset-0 hidden h-full w-full scale-150 object-contain md:block lg:scale-200"
            sizes="(min-width: 1024px) 1000px, (min-width: 768px) 1152px, 0px"
          />

          <form
            onSubmit={handleSubmit}
            className="relative flex flex-col items-center gap-6 bg-surface p-6 text-left md:p-8 lg:bg-transparent"
          >
            <FormField
              label="Name"
              size="sm"
              name="name"
              placeholder="Enter name"
              autoComplete="name"
              required
            />
            <FormField
              label="E-Mail"
              size="sm"
              name="email"
              type="email"
              placeholder="Enter E-Mail"
              autoComplete="email"
              required
            />
            <TextareaField
              label="What’s your project about?"
              size="sm"
              name="project"
              placeholder="Tell me a little about your project"
            />
            <Button
              type="submit"
              variant="primary"
              className="w-full md:w-1/3 xl:w-1/4"
            >
              Send
            </Button>
          </form>
        </div>

        <div className="relative flex items-start gap-2 xl:absolute xl:right-0 xl:bottom-0 xl:translate-x-1/6">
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
    </section>
  );
}
