import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap";

/** Елемент починає з'являтися, коли його верх піднявся вище цієї частки висоти екрана. */
const START = 0.88;
/** Картка велика, тому чекає, поки її видно трохи більше. */
const CARD_START = 0.8;
/** Пауза між сусідами, які зайшли на екран разом (рядки списку, картки в ряду). */
const STAGGER = 0.12;
/** Картки кейсів ідуть помітно одна за одною. */
const CARD_STAGGER = 0.25;
const MAX_WAIT = 0.8;

/**
 * Умови для `gsap.matchMedia()`: одна з двох завжди діє.
 * `reduced` — у системі ввімкнено «Зменшити рух»: лишається тільки проявлення (opacity),
 * без зсувів, масштабування, розкриття й руху за скролом.
 */
export const motionQueries = {
  motion: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
};

/** На скільки пікселів фото відстає від скролу в кожен бік. */
export const parallaxShift = () => (window.innerWidth >= 1024 ? 24 : 12);

const roleOf = (element: HTMLElement) => element.dataset.reveal ?? element.dataset.intro;

/**
 * Де починається поява. Елементи всередині `data-reveal-group` стартують разом, коли заходить уся група:
 * тоді черга йде зліва направо, навіть якщо картки різної висоти.
 */
function startOf(element: HTMLElement) {
  const line = roleOf(element) === "card" ? CARD_START : START;
  const target = element.closest("[data-reveal-group]") ?? element;
  return target.getBoundingClientRect().top + window.scrollY - window.innerHeight * line;
}

/** Готова до запуску поява одного елемента: одразу ставить його в початковий стан. */
function createReveal(element: HTMLElement, reduced: boolean) {
  // lazy: false — початкові стилі записуються одразу, інакше вміст міг би блимнути
  const base = { paused: true, lazy: false, ease: "power2.out" };

  // «Зменшити рух»: будь-який елемент лише проявляється на своєму місці
  if (reduced) {
    return gsap.from(element, { ...base, opacity: 0, duration: 0.6, clearProps: "opacity" });
  }

  switch (roleOf(element)) {
    case "title": {
      const split = SplitText.create(element, { type: "words" });
      return gsap.from(split.words, {
        ...base,
        opacity: 0,
        y: 40,
        duration: 0.5,
        stagger: { amount: 0.3 },
        // після появи заголовок знову звичайний текст
        onComplete: () => split.revert(),
      });
    }
    case "line":
      return gsap.from(element, {
        ...base,
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.8,
        ease: "power2.inOut",
        clearProps: "transform,transformOrigin",
      });
    case "photo":
      // від'ємні краї: фото всередині рухається за скролом, і рамка не має його обрізати
      return gsap.fromTo(
        element,
        { clipPath: "inset(-10% 0% 110% 0%)" },
        { ...base, clipPath: "inset(-10% 0% -10% 0%)", duration: 0.8, clearProps: "clipPath" },
      );
    default:
      return gsap.from(element, {
        ...base,
        opacity: 0,
        y: 40,
        duration: 0.6,
        clearProps: "opacity,transform",
      });
  }
}

/** Фото трохи відстає від скролу. Рухається вміст рамки, сама рамка стоїть на місці. */
function createParallax(frame: HTMLElement) {
  const photo = frame.firstElementChild;
  if (!photo) return;
  gsap.fromTo(
    photo,
    { y: () => parallaxShift() },
    {
      y: () => -parallaxShift(),
      ease: "none",
      scrollTrigger: {
        trigger: frame,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      },
    },
  );
}

/**
 * Поява елементів при скролі. Кожен з'являється один раз: атрибут `data-revealed` лишається на ньому,
 * тож після повернення на сторінку він одразу видимий.
 * Викликати всередині useGSAP; повертає функцію, яку треба викликати при прибиранні.
 */
export function revealOnScroll(elements: HTMLElement[], reduced: boolean) {
  let active = true;

  if (!reduced) {
    elements.filter((element) => roleOf(element) === "photo").forEach(createParallax);
  }

  const reveals = new Map(
    elements
      .filter((element) => !("revealed" in element.dataset))
      .map((element) => [element, createReveal(element, reduced)]),
  );

  if (reveals.size > 0) {
    ScrollTrigger.batch([...reveals.keys()], {
      // елемент у самому низу сторінки не доїде до START, тому старт — не пізніше кінця скролу
      start: (self) =>
        Math.min(startOf(self.trigger as HTMLElement), ScrollTrigger.maxScroll(window) - 2),
      end: "max",
      once: true,
      interval: 0.05,
      onEnter: (batch) => {
        if (!active) return;
        // поки грає перший екран, те, що видно під ним, чекає своєї черги
        let wait = document.querySelector("[data-intro-playing]") ? 0.5 : 0;
        const lastWait = wait + MAX_WAIT;

        for (const element of batch as HTMLElement[]) {
          const reveal = reveals.get(element);
          if (!reveal || "revealed" in element.dataset) continue;
          element.dataset.revealed = "";

          // уже прогорнули повз (перехід за посиланням, клавіша End) або елемента на цій ширині немає
          // (бічні картки каруселі до 1024) — показуємо без анімації, місця в черзі він не займає
          if (element.getClientRects().length === 0 || element.getBoundingClientRect().bottom < 0) {
            reveal.progress(1);
            continue;
          }
          reveal.delay(Math.min(wait, lastWait)).restart(true);
          wait += roleOf(element) === "card" ? CARD_STAGGER : STAGGER;
        }
      },
    });
  }

  return () => {
    active = false;
  };
}
