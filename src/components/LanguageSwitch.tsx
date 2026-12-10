export type Locale = "UA" | "EN";

export interface LanguageSwitchProps {
  /** Поточна мова сайту. */
  value: Locale;
  /** Викликається з новою мовою при виборі варіанта. */
  onChange: (value: Locale) => void;
}

const locales: Locale[] = ["UA", "EN"];

/**
 * Перемикач мови сайту — UA/EN у шапці.
 *
 * Токени: `font-display`, `text-body`, `rounded-control`, `accent`, `ink`, `ink-muted`.
 *
 * Контрольований компонент: стан мови зберігає сторінка, компонент лише
 * повідомляє про вибір через `onChange`. Використовуй один екземпляр на
 * сторінку, у шапці. Не використовуй для перемикання розділів сайту —
 * для цього є `Navigation`.
 *
 * ```tsx
 * <LanguageSwitch value={locale} onChange={setLocale} />
 * ```
 */
export function LanguageSwitch({ value, onChange }: LanguageSwitchProps) {
  return (
    <div
      role="group"
      aria-label="Мова сайту"
      className="inline-flex items-center gap-2 font-display text-body"
    >
      {locales.map((locale, index) => (
        <div key={locale} className="flex items-center gap-2">
          {index > 0 ? (
            <span aria-hidden="true" className="text-ink-muted">
              /
            </span>
          ) : null}
          <button
            type="button"
            aria-pressed={value === locale}
            onClick={() => onChange(locale)}
            className={`rounded-control px-2 py-2 transition-colors focus:not-focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
              value === locale
                ? "bg-accent text-ink"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            {locale}
          </button>
        </div>
      ))}
    </div>
  );
}
