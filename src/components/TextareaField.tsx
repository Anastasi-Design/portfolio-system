import { useId } from "react";
import type { TextareaHTMLAttributes } from "react";
import { ErrorIcon, type FieldSize } from "./FormField";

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
  /** `md` — звичайний розмір (текст `text-body`). `sm` — компактний (текст `text-small`, менші внутрішні відступи) для форм у кілька полів. @default "md" */
  size?: FieldSize;
  /** Висота поля в рядках; користувач може розтягнути поле вниз. @default 4 */
  rows?: number;
}

/**
 * Багаторядкове текстове поле форми з підписом над ним.
 * Виглядає і поводиться так само, як `FormField`, але для довшого тексту.
 *
 * Токени: `text-body` (`md`), `text-small` (`sm`), `rounded-control`, `ink-muted`, `surface`, `canvas`, `ink`, `danger`.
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
  size = "md",
  rows = 4,
  disabled,
  className,
  ...props
}: TextareaFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const errorId = `${fieldId}-error`;
  const showError = error && Boolean(errorMessage);

  const textClass = size === "sm" ? "text-small" : "text-body";
  const paddingClass = size === "sm" ? "px-3 py-2" : "px-4 py-3";

  const stateClasses = disabled
    ? "border-ink-muted bg-surface text-ink-muted cursor-not-allowed"
    : error
      ? "border-danger bg-surface text-ink active:bg-canvas"
      : "border-ink-muted bg-surface text-ink hover:border-ink focus-visible:border-ink active:border-ink active:bg-canvas";

  return (
    <div className="flex w-full flex-col items-start gap-2">
      <label htmlFor={fieldId} className={`${textClass} text-ink`}>
        {label}
      </label>
      <textarea
        id={fieldId}
        rows={rows}
        disabled={disabled}
        aria-invalid={error || undefined}
        aria-describedby={showError ? errorId : undefined}
        className={`w-full resize-y rounded-control border-2 ${paddingClass} ${textClass} placeholder:text-ink-muted outline-transparent transition-colors duration-200 focus:not-focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${stateClasses} ${className ?? ""}`}
        {...props}
      />
      {showError ? (
        <p id={errorId} className={`flex items-center gap-2 ${textClass} text-danger`}>
          <ErrorIcon className="shrink-0" />
          <span>{errorMessage}</span>
        </p>
      ) : null}
    </div>
  );
}
