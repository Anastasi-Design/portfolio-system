"use client";

import { type ReactNode, useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";

/**
 * Хто за ким з'являється. `next` — через скільки секунд після початку цієї групи стартує наступна,
 * `spread` — на скільки розтягнута черга всередині групи (слова заголовка, абзаци).
 * Коли є всі групи, вихід триває рівно 1,5 с; відсутня група пропускається разом зі своєю паузою.
 */
const steps = [
  { role: "label", duration: 0.4, spread: 0, next: 0.15 },
  { role: "title", duration: 0.5, spread: 0.3, next: 0.3 },
  { role: "text", duration: 0.4, spread: 0.1, next: 0.2 },
  { role: "action", duration: 0.4, spread: 0.1, next: 0.15 },
  { role: "photo", duration: 0.7, spread: 0, next: 0 },
] as const;

interface FirstScreenProps {
  children: ReactNode;
  className?: string;
}

/**
 * Поява першого екрана: мітка, заголовок по словах, текст, кнопки, фото згори вниз.
 *
 * Елемент усередині позначається атрибутом `data-intro="label | title | text | action | photo"`.
 * Кнопку познач на обгортці: у самої `Button` є свій `transition-opacity`, він сповільнив би появу.
 * До старту елементи ховає правило `[data-first-screen]` у globals.css.
 */
export function FirstScreen({ children, className }: FirstScreenProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const find = (role: string) =>
          gsap.utils.toArray<HTMLElement>(`[data-intro="${role}"]`, root);

        // скрипт завантажився запізно, і CSS уже показав вміст: не ховаємо його вдруге
        const first = root.querySelector("[data-intro]");
        const alreadyShown =
          !("introReady" in root.dataset) &&
          first !== null &&
          getComputedStyle(first).visibility === "visible";

        // далі початковий стан тримає GSAP, а не CSS
        root.dataset.introReady = "";
        if (alreadyShown) return;

        // lazy: false — початкові стилі записуються одразу, а не в наступному кадрі, коли вміст уже міг би блимнути
        const timeline = gsap.timeline({ defaults: { ease: "power2.out", lazy: false } });
        let at = 0;

        for (const { role, duration, spread, next } of steps) {
          const elements = find(role);
          if (elements.length === 0) continue;

          if (role === "photo") {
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
                y: 24,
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
