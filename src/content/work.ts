import type { Locale } from "./locale";

/** Підписи сторінок кейсів і превʼю. Самі тексти кейсів пишуться в Keystatic (src/content/work). */
export const workText = {
  uk: {
    list: "Роботи",
    metaTitle: "Роботи — UI/UX-дизайнерка",
    metaDescription: "Кейси UI/UX-дизайнерки: мобільні застосунки та вебсайти.",
    empty: "Кейси зʼявляться незабаром.",
    other: "Інші роботи",
    openImage: "Відкрити в повному розмірі",
    allWorks: "Усі роботи",
    types: { mobile: "Мобільний застосунок", web: "Вебсайт" },
    draft: "Чернетка: відвідувачі її не бачать",
    preview: "Режим превʼю: видно чернетки",
    exit: "Вийти з превʼю",
  },
  en: {
    list: "Work",
    metaTitle: "Work — UI/UX designer",
    metaDescription: "Case studies by a UI/UX designer: mobile apps and websites.",
    empty: "Case studies are coming soon.",
    other: "Other work",
    openImage: "Open full size",
    allWorks: "All work",
    types: { mobile: "Mobile app", web: "Website" },
    draft: "Draft: visitors cannot see it",
    preview: "Preview mode: drafts are visible",
    exit: "Exit preview",
  },
} satisfies Record<Locale, unknown>;
