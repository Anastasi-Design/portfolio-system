"use client";

import Link from "next/link";
import { useState } from "react";
import type { Work } from "@/lib/works";
import { Button } from "../Button";
import { Card } from "../Card";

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

/** Опубліковані кейси з колекції Work; чернеток тут немає. */
export default function Works({ works }: { works: Work[] }) {
  const cards = works.map((work) => ({
    href: work.href,
    image: work.cover,
    // назва кейсу на початку: це й назва посилання
    alt: `${work.title}. ${work.coverAlt}`,
  }));
  const count = cards.length;
  // кейс посередині списку: з трьох — другий, з двох — перший
  const [active, setActive] = useState(Math.floor((count - 1) / 2));
  // бокові картки — лише від трьох кейсів, інакше той самий кейс стояв би з обох боків
  const showSides = count >= 3;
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
      <h2 data-reveal="title" id="works-title" className="text-center font-display text-display">
        My works
      </h2>

      {/* 375/768: картка на всю ширину, під нею «<  точки  >».
          1024/1440: «<  мала · велика · мала  >», точки окремим рядком під ними. */}
      <div className="flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-8 lg:gap-x-4">
        <div
          data-reveal-group=""
          className="order-1 flex w-full items-center justify-center gap-4 lg:order-2 lg:w-auto lg:flex-1 lg:gap-6"
        >
          {showSides && (
            <div data-reveal="card" className="hidden lg:block lg:w-1/4">
              <Card key={cards[prev].href} {...cards[prev]} sizes="25vw" />
            </div>
          )}
          {/* обгортки карток лишаються на місці, коли карусель гортають: поява — лише перший раз */}
          <div
            data-reveal="card"
            className={`w-full md:w-3/4 ${showSides ? "lg:w-2/5" : "lg:w-1/2"}`}
          >
            <Card
              key={cards[active].href}
              {...cards[active]}
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          {showSides && (
            <div data-reveal="card" className="hidden lg:block lg:w-1/4">
              <Card key={cards[next].href} {...cards[next]} sizes="25vw" />
            </div>
          )}
        </div>

        <div data-reveal="item" className="order-2 flex lg:order-1">
          <Button variant="secondary" aria-label="Previous project" onClick={showPrev}>
            {"<"}
          </Button>
        </div>

        <div data-reveal="item" className="order-3 flex items-center justify-center gap-4 text-ink lg:order-4 lg:w-full">
          {cards.map((card, index) => (
            <Dot key={card.href} active={index === active} />
          ))}
          <p className="sr-only" aria-live="polite">
            Project {active + 1} of {count}
          </p>
        </div>

        <div data-reveal="item" className="order-4 flex lg:order-3">
          <Button variant="secondary" aria-label="Next project" onClick={showNext}>
            {">"}
          </Button>
        </div>
      </div>

      <p data-reveal="text" className="max-w-md text-center font-display text-caption">
        Tip: click on card to learn more!
      </p>

      <Link
        data-reveal="item"
        href="/work"
        className="rounded-control font-display text-body underline hover:text-accent focus:not-focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        See all my works
      </Link>
    </section>
  );
}
