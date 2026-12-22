"use client";

import { useEffect, useId, useState } from "react";
import { Button } from "./Button";

export interface NavigationItem {
  label: string;
  href: string;
  /** Пункт лише в меню-бургері (до 1024 px): від 1024 його роль виконує окремий елемент шапки, наприклад кнопка. */
  mobileOnly?: boolean;
}

export interface NavigationProps {
  /** Пункти меню сайту. */
  items: NavigationItem[];
  /** `href` активного пункту (поточна сторінка). */
  activeHref?: string;
}

// min-h-11 — поле натискання не менше 44 px заввишки за будь-якого шрифту
const itemBaseClasses =
  "flex min-h-11 items-center rounded-control px-4 py-2 font-display text-body transition-colors hover:bg-surface hover:text-ink focus:not-focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

function itemClasses(isActive: boolean) {
  return `${itemBaseClasses} ${isActive ? "text-ink underline decoration-2 underline-offset-4" : "text-ink-muted"}`;
}

/** Бургер (три лінії); коли меню відкрите — хрестик. Колір — від тексту кнопки. */
function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      {open ? (
        <path d="M5 5l14 14M19 5L5 19" />
      ) : (
        <path d="M3 6h18M3 12h18M3 18h18" />
      )}
    </svg>
  );
}

/**
 * Навігація сайту — пункти меню в рядок від 1024 px (`lg:`), на вужчому екрані
 * згорнуті в кнопку.
 *
 * Токени: `font-display`, `text-body`, `rounded-control`, `ink`, `ink-muted`, `surface`, `line`.
 *
 * Використовуй для списку посилань на розділи сайту в шапці. Не використовуй
 * для дій на сторінці (відправити форму тощо) — для цього є `Button`.
 *
 * ```tsx
 * <Navigation
 *   items={[
 *     { label: "MY WORKS", href: "/#works" },
 *     { label: "ABOUT ME", href: "/about" },
 *     { label: "CONTACT ME", href: "/contact", mobileOnly: true },
 *   ]}
 *   activeHref="/about"
 * />
 * ```
 */
export function Navigation({ items, activeHref }: NavigationProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <nav aria-label="Основна навігація" className="relative">
      <Button
        variant="secondary"
        className="!border-transparent hover:bg-surface focus-visible:!outline-none lg:hidden"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? "Закрити меню" : "Відкрити меню"}
        onClick={() => setOpen((value) => !value)}
      >
        <MenuIcon open={open} />
      </Button>

      <ul
        id={menuId}
        className={`${open ? "flex" : "hidden"} absolute top-full right-0 z-10 w-max flex-col gap-2 rounded-control border-2 border-line bg-surface p-4 lg:static lg:z-auto lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-6 lg:border-0 lg:bg-transparent lg:p-0`}
      >
        {items.map((item) => {
          const isActive = item.href === activeHref;
          return (
            <li key={item.href} className={item.mobileOnly ? "lg:hidden" : undefined}>
              <a
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={itemClasses(isActive)}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
