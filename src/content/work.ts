import type { Locale } from "./locale";

/** Підписи сторінки кейсу. Самі тексти кейсів пишуться в Keystatic (src/content/work). */
export const workText = {
  uk: { back: "На головну", types: { mobile: "Мобільний застосунок", web: "Вебсайт" }, draft: "Чернетка: на живому сайті не видно" },
  en: { back: "Back to home", types: { mobile: "Mobile app", web: "Website" }, draft: "Draft: hidden on the live site" },
} satisfies Record<Locale, unknown>;
