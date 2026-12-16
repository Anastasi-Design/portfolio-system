import { useId } from "react";
import type { InputHTMLAttributes, SVGProps } from "react";

export interface FormFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  /** Підпис над полем. Показується завжди. */
  label: string;
  /** Поле в стані помилки: межа — danger, зʼявляється іконка помилки. @default false */
  error?: boolean;
  /** Текст помилки під полем. Враховується лише коли `error`. */
  errorMessage?: string;
  /** id поля; якщо не передати, згенерується автоматично і звʼяже підпис із полем. */
  id?: string;
}

/** Іконка помилки поля; спільна для FormField і TextareaField. */
export function ErrorIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" {...props}>
      <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <line x1="8" y1="4.75" x2="8" y2="8.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="8" cy="11.25" r="0.9" fill="currentColor" />
    </svg>
  );
}

/**
 * Текстове поле форми з підписом над ним.
 *
 * Токени: `text-body`, `rounded-control`, `ink-muted`, `surface`, `ink`, `danger`.
 *
 * Використовуй для короткого однорядкового вводу (ім'я, email тощо).
 * Не використовуй для багаторядкового тексту — для цього є `TextareaField`.
 *
 * ```tsx
 * <FormField label="Email" placeholder="you@example.com" />
 * <FormField label="Email" error errorMessage="Введіть коректний email" />
 * ```
 */
export function FormField({
  label,
  error = false,
  errorMessage,
  id,
  disabled,
  className,
  ...props
}: FormFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const showError = error && Boolean(errorMessage);

  const stateClasses = disabled
    ? "border-ink-muted bg-surface text-ink-muted cursor-not-allowed"
    : error
      ? "border-danger bg-surface text-ink"
      : "border-ink-muted bg-surface text-ink hover:border-ink";

  return (
    <div className="flex w-full flex-col items-start gap-2">
      <label htmlFor={inputId} className="text-body text-ink">
        {label}
      </label>
      <input
        id={inputId}
        disabled={disabled}
        aria-invalid={error || undefined}
        aria-describedby={showError ? errorId : undefined}
        className={`w-full rounded-control border-2 px-4 py-3 text-body placeholder:text-ink-muted transition-colors focus:not-focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${stateClasses} ${className ?? ""}`}
        {...props}
      />
      {showError ? (
        <p id={errorId} className="flex items-center gap-2 text-body text-danger">
          <ErrorIcon className="shrink-0" />
          <span>{errorMessage}</span>
        </p>
      ) : null}
    </div>
  );
}
