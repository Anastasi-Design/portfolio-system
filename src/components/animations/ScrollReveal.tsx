"use client";

import { type ReactNode, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { motionQueries, revealOnScroll } from "./reveal";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
}

/**
 * Рух при скролі: кожен позначений елемент з'являється сам, коли заходить на екран, і лише один раз.
 *
 * Елемент усередині позначається атрибутом `data-reveal`:
 * - `title` — заголовок, по словах;
 * - `line` — лінія, малюється зліва направо (компонент `SectionLine`);
 * - `photo` — рамка навколо фото: розкривається згори вниз, фото всередині трохи рухається за скролом;
 * - `text`, `item`, `card` — абзац, рядок списку, картка: піднімаються, сусіди по черзі.
 *
 * `data-reveal-group` на спільній обгортці: елементи всередині стартують разом, коли заходить уся група.
 *
 * Коли в системі ввімкнено «Зменшити рух», усе це лише проявляється на своєму місці.
 *
 * `Button` познач на обгортці: у неї свій `transition-opacity`.
 */
export function ScrollReveal({ children, className }: ScrollRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      gsap.matchMedia().add(motionQueries, (context) => {
        const reduced = Boolean(context.conditions?.reduced);
        const elements = gsap.utils
          .toArray<HTMLElement>("[data-reveal]", root)
          // абзац усередині рядка списку з'являється разом із рядком
          .filter((element) => !element.parentElement?.closest("[data-reveal]"));
        if (elements.length === 0) return;

        // скрипт завантажився запізно, і CSS уже показав вміст: не ховаємо його вдруге
        const alreadyShown =
          !("revealReady" in root.dataset) && getComputedStyle(elements[0]).opacity === "1";
        if (alreadyShown) {
          root.dataset.revealReady = "on";
          return;
        }

        let stopReveal: (() => void) | undefined;
        const prepare = () => {
          context.add(() => {
            root.dataset.revealReady = "on";
            stopReveal = revealOnScroll(elements, reduced);
          });
        };

        // повернення на сторінку: готуємо одразу, до першого кадру
        if (root.dataset.revealReady === "on") {
          prepare();
          return () => stopReveal?.();
        }

        // секція готується, коли до неї лишається пів екрана: інакше робота для всієї сторінки
        // на старті затримала б перший екран (LCP). Доти елементи ховає CSS
        root.dataset.revealReady = "waiting";
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            prepare();
          },
          { rootMargin: "50% 0px" },
        );
        observer.observe(root);
        return () => {
          observer.disconnect();
          stopReveal?.();
        };
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} data-scroll-reveal="" className={className}>
      {children}
    </div>
  );
}
