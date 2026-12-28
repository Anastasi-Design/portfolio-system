"use client";

import Image, { type StaticImageData } from "next/image";
import { useId } from "react";

export interface CardProps {
  /** Куди веде картка — сторінка кейсу. */
  href: string;
  /** Обкладинка кейсу, імпортована з `src/assets/` (`import cover from "@/assets/..."`). Обрізається під `aspect-cover`. */
  image: StaticImageData;
  /** Опис обкладинки для скрінрідера. Це й назва посилання, тому назви в ньому кейс (текст, що є на картинці). */
  alt: string;
  /**
   * Картка недоступна, але лишається у фокусі з клавіатури:
   * це `aria-disabled`, клік ігнорується.
   * @default false
   */
  disabled?: boolean;
  /** Пояснення, чому картка недоступна. Показується під карткою і зв'язується з нею через `aria-describedby`. Враховується лише коли `disabled`. */
  disabledReason?: string;
  /** Атрибут `sizes` для `next/image`: яку ширину займає картка на різних екранах. @default "100vw" */
  sizes?: string;
  /** Додаткові класи для ширини картки в розкладці сторінки. */
  className?: string;
}

/**
 * Картка кейсу — обкладинка-посилання на сторінку кейсу (наприклад, у каруселі «My works»).
 *
 * Токени: `rounded-card`, `aspect-cover`, `ink`, `accent`, `ink-muted`, `surface`, `font-mono`, `text-small`.
 *
 * Ширину задає батьківська розкладка через `className`; висота йде від `aspect-cover`.
 *
 * ```tsx
 * import cover from "@/assets/works/lingo-app/cover.webp";
 * <Card href="/cases/lingo-meter" image={cover} alt="Lingo Meter — learning languages app" />
 * ```
 */
export function Card({
  href,
  image,
  alt,
  disabled = false,
  disabledReason = "Кейс ще готується.",
  sizes = "100vw",
  className,
}: CardProps) {
  const descriptionId = useId();

  const stateClasses = disabled
    ? "border-ink-muted cursor-not-allowed"
    : "border-ink hover:border-accent focus-visible:border-accent active:border-accent motion-safe:active:scale-98";

  return (
    <div className={`flex flex-col gap-2 ${className ?? ""}`}>
      <a
        href={href}
        aria-disabled={disabled}
        aria-describedby={disabled ? descriptionId : undefined}
        onClick={(event) => {
          if (disabled) event.preventDefault();
        }}
        className={`group block overflow-hidden rounded-card border-3 bg-surface outline-transparent transition duration-200 focus:not-focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${stateClasses}`}
      >
        <Image
          src={image}
          alt={alt}
          sizes={sizes}
          className={`aspect-cover h-auto w-full object-cover transition-transform duration-300 ${disabled ? "opacity-50" : "motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"}`}
        />
      </a>

      {disabled && (
        <p id={descriptionId} className="font-mono text-small text-ink-muted">
          {disabledReason}
        </p>
      )}
    </div>
  );
}
