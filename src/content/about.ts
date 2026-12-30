import type { Locale } from "./locale";

/** Тексти сторінки «Про мене»: українські дослівно з плану сайту, англійські (крім позиціонування) це переклад, його варто вичитати. */
const uk = {
  metaTitle: "Про мене — UI/UX-дизайнерка",
  metaDescription: "UI/UX-дизайнерка: навчання, інструменти, підхід до роботи та яку позицію шукаю.",
  title: "Про мене",
  lead: "Мене звати Ірина Штенцова. Я UI/UX-дизайнерка. Проєктую акуратні інтерфейси на основі проблем користувачів, від дослідження до готових екранів, і збираю їх у Figma з компонентів та стилів, щоб їх було зручно передавати в розробку.",
  certificates: {
    title: "Навчання",
    text: "Сертифікати з UI/UX-дизайну:",
    items: ["GoIT", "Beetroot Academy", "«Крила»"],
  },
  tools: {
    title: "Інструменти",
    text: "Основний інструмент — Figma.",
  },
  process: {
    title: "Як я працюю",
    text: "Починаю з проблеми користувача: дивлюся конкурентів, складаю персони й CJM. Далі структура, сценарії та UI.",
    link: "Усі шість кроків на головній",
  },
  seeking: {
    title: "Що я шукаю",
    text: "Junior UI, Junior UI/UX або стажування. У пріоритеті — віддалено або часткова зайнятість у команді компанії; відкрита й до окремих проєктів. Офіс чи гібрид — Київ, Полтава, Харків; компанії за кордоном — віддалено.",
  },
  write: "Написати мені",
};

const en: typeof uk = {
  metaTitle: "About — UI/UX designer",
  metaDescription: "UI/UX designer: education, tools, way of working and the role I am looking for.",
  title: "About me",
  lead: "My name is Iryna Shtentsova. I’m a UI/UX designer. I design clean interfaces around user problems, from research to final screens, and organize them in Figma with components and styles, so they’re easy to hand off to developers.",
  certificates: {
    title: "Education",
    text: "UI/UX design certificates:",
    items: ["GoIT", "Beetroot Academy", "“Krylia”"],
  },
  tools: {
    title: "Tools",
    text: "My main tool is Figma.",
  },
  process: {
    title: "How I work",
    text: "I start with the user’s problem: I study competitors and build personas and a CJM. Then come structure, user flows and UI.",
    link: "All six steps on the home page",
  },
  seeking: {
    title: "What I’m looking for",
    text: "Junior UI, Junior UI/UX or an internship. My priority is remote or part-time work in a company team; I’m also open to separate projects. Office or hybrid: Kyiv, Poltava, Kharkiv. Companies abroad: remote only.",
  },
  write: "Write to me",
};

export const aboutText: Record<Locale, typeof uk> = { uk, en };
