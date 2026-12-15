import Link from "next/link";

export interface LanguageSwitchProps {
  /** Поточна мова. */
  lang: "uk" | "en";
  /** Адреса тієї самої сторінки в кожній мові. За замовчуванням: головна. */
  paths?: { uk: string; en: string };
}

const languages = [
  { code: "uk", short: "UA", name: "Українська" },
  { code: "en", short: "EN", name: "English" },
] as const;

/** Перемикач мови сайту: два посилання на українську та англійську версії. */
export function LanguageSwitch({ lang, paths = { uk: "/", en: "/en" } }: LanguageSwitchProps) {
  return (
    <ul
      aria-label={lang === "uk" ? "Мова" : "Language"}
      className="flex gap-2 rounded-control border border-line p-2"
    >
      {languages.map((item) => (
        <li key={item.code} className="flex">
          <Link
            href={paths[item.code]}
            hrefLang={item.code}
            lang={item.code}
            title={item.name}
            aria-current={item.code === lang ? "true" : undefined}
            className={`rounded-control px-3 py-2 font-mono text-caption transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selection ${
              item.code === lang ? "bg-ink text-canvas" : "text-ink-muted hover:text-ink"
            }`}
          >
            {item.short}
          </Link>
        </li>
      ))}
    </ul>
  );
}
