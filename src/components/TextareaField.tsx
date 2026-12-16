import { useId } from "react";
import type { TextareaHTMLAttributes } from "react";
import { ErrorIcon } from "./FormField";

export interface TextareaFieldProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> {
  /** Підпис над полем. Показується завжди. */
  label: string;
  /** Поле в стані помилки: межа — danger, зʼявляється іконка помилки. @default false */
  error?: boolean;
  /** Текст помилки під полем. Враховується лише коли `error`. */
  errorMessage?: string;
  /** id поля; якщо не передати, згенерується автоматично і звʼяже підпис із полем. */
  id?: string;
  /** Висота поля в рядках; користувач може розтягнути поле вниз. @default 4 */
  rows?: number;
}

/**
 * Багаторядкове текстове поле форми з підписом над ним.
 * Виглядає і поводиться так само, як `FormField`, але для довшого тексту.
 *
 * Токени: `text-body`, `rounded-control`, `ink-muted`, `surface`, `ink`, `danger`.
 *
 * Використовуй для вільного тексту в кілька речень (опис проєкту, повідомлення).
 * Не використовуй для короткого однорядкового вводу — для цього є `FormField`.
 *
 * ```tsx
 * <TextareaField label="What’s your project about?" placeholder="Tell me a little about your project" />
 * <TextareaField label="Message" error errorMessage="Напишіть кілька слів про проєкт" />
 * ```
 */
export function TextareaField({
  label,
  error = false,
  errorMessage,
  id,
  rows = 4,
  disabled,
  className,
  ...props
}: TextareaFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const errorId = `${fieldId}-error`;
  const showError = error && Boolean(errorMessage);

  const stateClasses = disabled
    ? "border-ink-muted bg-surface text-ink-muted cursor-not-allowed"
    : error
      ? "border-danger bg-surface text-ink"
      : "border-ink-muted bg-surface text-ink hover:border-ink";

  return (
    <div className="flex w-full flex-col items-start gap-2">
      <label htmlFor={fieldId} className="text-body text-ink">
        {label}
      </label>
      <textarea
        id={fieldId}
        rows={rows}
        disabled={disabled}
        aria-invalid={error || undefined}
        aria-describedby={showError ? errorId : undefined}
        className={`w-full resize-y rounded-control border-2 px-4 py-3 text-body placeholder:text-ink-muted transition-colors focus:not-focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${stateClasses} ${className ?? ""}`}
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
