import type { Locale } from "./locale";

/** Тексти сторінки «Про мене». Чернетки зі «Зібраних відповідей» плану: перевір і заміни своїми. */
const uk = {
  metaTitle: "Про мене — UI/UX-дизайнерка",
  title: "Про мене",
  lead: "Я UI/UX-дизайнерка. Проєктую акуратні інтерфейси на основі проблем користувачів, від дослідження до клікабельного прототипу, і збираю їх у Figma з компонентів та стилів, щоб їх було зручно передавати в розробку.",
  certificates: {
    title: "Навчання",
    text: "Сертифікати з UI/UX-дизайну:",
    items: ["GoIT", "Beetroot Academy", "«Крила»"],
  },
  tools: {
    title: "Інструменти",
    text: "Основний інструмент — Figma: компоненти, стилі й клікабельні прототипи.",
  },
  seeking: {
    title: "Яку роботу шукаю",
    text: "Junior UI, Junior UI/UX або стажування. У пріоритеті віддалена робота або часткова зайнятість у команді компанії; відкрита й до окремих проєктів. Офіс чи гібрид — Київ, Полтава, Харків. Компанії за кордоном — віддалено.",
  },
  write: "Написати мені",
};

const en: typeof uk = {
  metaTitle: "About — UI/UX designer",
  title: "About me",
  lead: "I’m a UI/UX designer. I design clean interfaces around user problems, from research to a clickable prototype, and organize them in Figma with components and styles, so they’re easy to hand off to developers.",
  certificates: {
    title: "Education",
    text: "UI/UX design certificates:",
    items: ["GoIT", "Beetroot Academy", "“Krylia”"],
  },
  tools: {
    title: "Tools",
    text: "My main tool is Figma: components, styles and clickable prototypes.",
  },
  seeking: {
    title: "What I’m looking for",
    text: "Junior UI, Junior UI/UX or an internship. My priority is remote or part-time work in a company team; I’m also open to separate projects. Office or hybrid: Kyiv, Poltava, Kharkiv. Companies abroad: remote only.",
  },
  write: "Write to me",
};

export const aboutText: Record<Locale, typeof uk> = { uk, en };
