"use client";

import { useState } from "react";
import { Button } from "../Button";
import { Card } from "../Card";
import bakery from "@/assets/works/bakery.png";
import lingoMeter from "@/assets/works/lingo-meter.png";
import safePlace from "@/assets/works/safe-place.png";

// сторінок кейсів ще немає — посилання-заглушки
const works = [
  {
    href: "#works",
    image: bakery,
    alt: "Toronto Cupcakes — cakes and more, desserts delivery website",
  },
  {
    href: "#works",
    image: lingoMeter,
    alt: "Lingo Meter — learning languages app",
  },
  {
    href: "#works",
    image: safePlace,
    alt: "Safe Place — UX/UI case study",
  },
];

/** Піксельна точка пагінації: залита — поточна картка, контурна — решта. */
function Dot({ active }: { active: boolean }) {
  return active ? (
    <svg viewBox="0 0 34 34" className="size-8" fill="currentColor" aria-hidden="true">
      <path d="M22.67 0v4.53h6.8v6.8H34v11.34h-4.53v6.8h-6.8V34H11.33v-4.53h-6.8v-6.8H0V11.33h4.53v-6.8h6.8V0z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden="true">
      <path d="M16 0v3.2h4.8V8H24v8h-3.2v4.8H16V24H8v-3.2H3.2V16H0V8h3.2V3.2H8V0zm-1.6 3.2H9.6v3.2H6.4v3.2H3.2v4.8h3.2v3.2h3.2v3.2h4.8v-3.2h3.2v-3.2h3.2V9.6h-3.2V6.4h-3.2z" />
    </svg>
  );
}

export default function Works() {
  const [active, setActive] = useState(1);
  const count = works.length;
  const prev = (active + count - 1) % count;
  const next = (active + 1) % count;

  const showPrev = () => setActive(prev);
  const showNext = () => setActive(next);

  return (
    <section
      id="works"
      aria-labelledby="works-title"
      aria-roledescription="carousel"
      className="flex flex-col items-center gap-8"
    >
      <h2 id="works-title" className="text-center font-display text-display">
        My works
      </h2>

      {/* 375/768: картка на всю ширину, під нею «<  точки  >».
          1024/1440: «<  мала · велика · мала  >», точки окремим рядком під ними. */}
      <div className="flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-8 lg:gap-x-4">
        <div className="order-1 flex w-full items-center justify-center gap-4 lg:order-2 lg:w-auto lg:flex-1 lg:gap-6">
          <div className="hidden lg:block lg:w-1/4">
            <Card key={works[prev].alt} {...works[prev]} sizes="25vw" />
          </div>
          <Card
            key={works[active].alt}
            {...works[active]}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="w-full md:w-3/4 lg:w-2/5"
          />
          <div className="hidden lg:block lg:w-1/4">
            <Card key={works[next].alt} {...works[next]} sizes="25vw" />
          </div>
        </div>

        <Button
          variant="secondary"
          aria-label="Previous project"
          onClick={showPrev}
          className="order-2 lg:order-1"
        >
          {"<"}
        </Button>

        <div className="order-3 flex items-center justify-center gap-4 text-ink lg:order-4 lg:w-full">
          {works.map((work, index) => (
            <Dot key={work.alt} active={index === active} />
          ))}
          <p className="sr-only" aria-live="polite">
            Project {active + 1} of {count}
          </p>
        </div>

        <Button
          variant="secondary"
          aria-label="Next project"
          onClick={showNext}
          className="order-4 lg:order-3"
        >
          {">"}
        </Button>
      </div>

      <p className="max-w-md text-center font-display text-caption">
        Tip: click on card to learn more!
      </p>
    </section>
  );
}
