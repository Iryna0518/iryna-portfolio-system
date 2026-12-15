import type { Locale } from "./locale";

const uk = {
  status: "Відкрита до роботи · віддалено або part-time",
  role: "UI/UX-дизайнерка",
  title: "Чисті інтерфейси, що вирішують проблеми користувача",
  lead: "Проєктую акуратні інтерфейси на основі проблем користувачів, від дослідження до клікабельного прототипу, і збираю їх у Figma з компонентів та стилів.",
  works: "Дивитися роботи",
  write: "Написати мені",
  chip: "Компоненти · Токени · Прототипи",
  buy: "Купити квиток",
  more: "Детальніше",
  stepTitle: "Компоненти",
  stepText: "Варіанти, стани, стилі",
  cursor: "Дизайнерка",
};

const en: typeof uk = {
  status: "Open to work · remote or part-time",
  role: "UI/UX designer",
  title: "Clean interfaces built on user problems",
  lead: "I design clean interfaces around user problems, from research to a clickable prototype, and organize them in Figma with components and styles.",
  works: "View work",
  write: "Write to me",
  chip: "Components · Tokens · Prototypes",
  buy: "Buy a ticket",
  more: "Learn more",
  stepTitle: "Components",
  stepText: "Variants, states, styles",
  cursor: "Designer",
};

export const heroText: Record<Locale, typeof uk> = { uk, en };
