import type { Locale } from "./locale";

/** Тексти сторінки 404. Показуються обидві мови: адреса невідома, тож мову не вгадуємо. */
export const notFoundText: Record<Locale, { title: string; text: string; works: string }> = {
  uk: { title: "Сторінку не знайдено", text: "Такої адреси немає. Можливо, сторінку перенесли.", works: "Дивитися роботи" },
  en: { title: "Page not found", text: "This address doesn’t exist. The page may have moved.", works: "See my work" },
};
