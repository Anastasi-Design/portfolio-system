"use client";

import { type ReactNode, useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { motionQueries, parallaxShift, revealOnScroll } from "./reveal";

/**
 * Хто за ким з'являється. `next` — через скільки секунд після початку цієї групи стартує наступна,
 * `spread` — на скільки розтягнута черга всередині групи (слова заголовка, абзаци).
 * Весь вихід — до 1,5 с; відсутня група пропускається разом зі своєю паузою.
 * `photo` розкривається згори вниз, решта піднімається; `photo` і `card` на одній сторінці разом не бувають.
 */
const steps = [
  { role: "label", duration: 0.5, spread: 0, next: 0.15 },
  { role: "title", duration: 0.5, spread: 0.3, next: 0.3 },
  { role: "text", duration: 0.5, spread: 0.15, next: 0.2 },
  { role: "action", duration: 0.5, spread: 0.1, next: 0.15 },
  { role: "photo", duration: 0.7, spread: 0, next: 0 },
  { role: "card", duration: 0.6, spread: 0.25, next: 0 },
] as const;

interface FirstScreenProps {
  children: ReactNode;
  className?: string;
}

/**
 * Поява першого екрана: мітка, заголовок по словах, текст, кнопки, фото згори вниз.
 * Грає при кожному відкритті сторінки, зокрема повторному (на відміну від появ при скролі).
 *
 * Елемент усередині позначається атрибутом `data-intro="label | title | text | action | photo | card"`.
 * Те, що при відкритті нижче екрана (телефон), з'являється при скролі, як у ScrollReveal.
 * Кнопку познач на обгортці: у самої `Button` є свій `transition-opacity`, він сповільнив би появу.
 * Коли в системі ввімкнено «Зменшити рух», елементи по черзі проявляються, але не рухаються.
 * До старту елементи ховає правило `[data-first-screen]` у globals.css.
 */
export function FirstScreen({ children, className }: FirstScreenProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      gsap.matchMedia().add(motionQueries, (context) => {
        const reduced = Boolean(context.conditions?.reduced);
        const all = gsap.utils.toArray<HTMLElement>("[data-intro]", root);

        // скрипт завантажився запізно, і CSS уже показав вміст: не ховаємо його вдруге
        const alreadyShown =
          !("introReady" in root.dataset) &&
          all.length > 0 &&
          getComputedStyle(all[0]).visibility === "visible";

        // далі початковий стан тримає GSAP, а не CSS
        root.dataset.introReady = "";
        if (alreadyShown) return;

        // що видно одразу — у спільний вихід, що нижче екрана — при скролі
        const isBelow = (element: HTMLElement) =>
          "revealed" in element.dataset ||
          element.getBoundingClientRect().top + window.scrollY >=
            // картка, від якої видно лише край, теж чекає скролу
            window.innerHeight * (element.dataset.intro === "card" ? 0.9 : 1);
        const below = all.filter(isBelow);
        const visible = all.filter((element) => !below.includes(element));
        const stopReveal = revealOnScroll(below, reduced);

        // фото трохи відстає від скролу; починає зі свого місця
        const photos = visible.filter((element) => element.dataset.intro === "photo");
        if (photos.length > 0 && !reduced) {
          gsap.fromTo(
            photos,
            { y: 0 },
            {
              y: () => parallaxShift(),
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: 0,
                end: "bottom top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        // lazy: false — початкові стилі записуються одразу, а не в наступному кадрі, коли вміст уже міг би блимнути
        const timeline = gsap.timeline({
          defaults: { ease: "power2.out", lazy: false },
          onComplete: () => {
            delete root.dataset.introPlaying;
          },
        });
        root.dataset.introPlaying = "";
        let at = 0;

        for (const { role, duration, spread, next } of steps) {
          const elements = visible.filter((element) => element.dataset.intro === role);
          if (elements.length === 0) continue;

          if (reduced) {
            // «Зменшити рух»: та сама черга, але елементи лише проявляються на своєму місці
            timeline.from(
              elements,
              {
                autoAlpha: 0,
                duration,
                stagger: { amount: spread },
                clearProps: "opacity,visibility",
              },
              at,
            );
          } else if (role === "photo") {
            timeline.fromTo(
              elements,
              { clipPath: "inset(0% 0% 100% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)", duration, clearProps: "clipPath" },
              at,
            );
          } else {
            const split = role === "title" ? SplitText.create(elements, { type: "words" }) : null;
            timeline.from(
              split ? split.words : elements,
              {
                autoAlpha: 0,
                y: role === "card" ? 40 : 24,
                duration,
                stagger: { amount: spread },
                clearProps: "opacity,visibility,transform",
                // після появи заголовок знову звичайний текст
                onComplete: () => split?.revert(),
              },
              at,
            );
          }
          at += next;
        }

        return () => {
          delete root.dataset.introPlaying;
          stopReveal();
        };
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} data-first-screen="" className={className}>
      {children}
    </div>
  );
}
