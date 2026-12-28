"use client";

import { useId } from "react";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "md" | "lg";

interface ButtonBaseProps {
  /** `primary` — залита accent, для головної дії на екрані. `secondary` — без заливки, з межею ink-muted, для другорядної дії. @default "primary" */
  variant?: ButtonVariant;
  /** `md` — звичайний розмір. `lg` — великий. @default "md" */
  size?: ButtonSize;
  /**
   * Кнопка недоступна, але лишається доступною для фокусу з клавіатури:
   * це `aria-disabled`, а не атрибут `disabled`. Натискання (миша, Enter, Space) ігнорується.
   * @default false
   */
  disabled?: boolean;
  /** Пояснення, чому кнопка недоступна. Показується під кнопкою і зв'язується з нею через `aria-describedby`. Враховується лише коли `disabled`. */
  disabledReason?: string;
  children: ReactNode;
}

export type ButtonAsButtonProps = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "disabled"> & {
    href?: undefined;
  };

export type ButtonAsLinkProps = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    /**
     * Якщо передано — кнопка рендериться як посилання (`<a href>`) з тими
     * самими класами, замість `<button>`. Для переходу на іншу сторінку чи
     * зовнішній ресурс (наприклад, Telegram) — не для дії на поточному екрані.
     */
    href: string;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

const sizeClasses: Record<ButtonSize, string> = {
  md: "px-6 py-3",
  lg: "px-8 py-4",
};

/**
 * Кнопка дизайн-системи — основний спосіб викликати дію (наприклад, «CONTACT ME»).
 *
 * Токени: `font-display`, `text-body`, `rounded-control`, `accent`, `ink`, `ink-muted`, `surface`.
 *
 * Використовуй, коли потрібна одна явна дія (`primary`) або другорядна дія поруч
 * з головною (`secondary`). Для дії на поточному екрані (відправити форму)
 * лиши `href` непереданим — рендериться `<button>`. Для переходу на іншу
 * сторінку чи зовнішній ресурс передай `href` — рендериться `<a>` з тими
 * самими класами.
 *
 * ```tsx
 * <Button variant="primary" size="lg" href="https://t.me/your_handle">CONTACT ME</Button>
 * <Button variant="secondary" onClick={openForm}>ABOUT ME</Button>
 * ```
 */
export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    disabled = false,
    disabledReason = "Кнопка тимчасово недоступна.",
    children,
    className,
    href,
    ...rest
  } = props;

  const descriptionId = useId();

  // outline-transparent: у фокусі контур проявляється за ті самі 200 мс, а не вискакує
  const base =
    "inline-flex items-center justify-center font-display text-body rounded-control border-2 outline-transparent transition duration-200 focus:not-focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

  const variantClasses = disabled
    ? "border-ink-muted bg-surface text-ink-muted cursor-not-allowed"
    : variant === "primary"
      ? "border-transparent bg-accent text-ink hover:border-ink hover:opacity-90 active:border-ink active:opacity-80 motion-safe:active:scale-97"
      : "border-ink-muted bg-transparent text-ink hover:border-ink active:border-ink motion-safe:active:scale-97";

  const classes = `${base} ${sizeClasses[size]} ${variantClasses} ${className ?? ""}`;

  const element =
    href !== undefined ? (
      <a
        href={href}
        aria-disabled={disabled}
        aria-describedby={disabled ? descriptionId : undefined}
        className={classes}
        {...(rest as Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">)}
        onClick={(event) => {
          if (disabled) {
            event.preventDefault();
            return;
          }
          (rest as AnchorHTMLAttributes<HTMLAnchorElement>).onClick?.(event);
        }}
      >
        {children}
      </a>
    ) : (
      <button
        type="button"
        aria-disabled={disabled}
        aria-describedby={disabled ? descriptionId : undefined}
        className={classes}
        {...(rest as Omit<ButtonHTMLAttributes<HTMLButtonElement>, "disabled">)}
        onClick={(event) => {
          if (disabled) {
            event.preventDefault();
            return;
          }
          (rest as ButtonHTMLAttributes<HTMLButtonElement>).onClick?.(event);
        }}
      >
        {children}
      </button>
    );

  if (!disabled) {
    return element;
  }

  return (
    <div className="inline-flex flex-col items-start gap-2">
      {element}
      <p id={descriptionId} className="text-body text-ink-muted">
        {disabledReason}
      </p>
    </div>
  );
}
