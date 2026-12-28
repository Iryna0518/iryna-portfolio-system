import type { Locale } from "./locale";

/** Тексти коротких секцій головної. */
const uk = {
  works: { title: "Вибрані роботи" },
  about: {
    title: "Коротко про мене",
    text: "Я UI/UX-дизайнерка. Проєктую інтерфейси на основі проблем користувачів і збираю їх у Figma з компонентів та стилів. Шукаю позицію Junior UI/UX або стажування.",
    link: "Більше про мене",
  },
  contact: { before: "Пошта й інші канали: ", link: "на сторінці контактів" },
};

const en: typeof uk = {
  works: { title: "Selected work" },
  about: {
    title: "About me",
    text: "I’m a UI/UX designer. I design interfaces around user problems and organize them in Figma with components and styles. I’m looking for a Junior UI/UX role or an internship.",
    link: "More about me",
  },
  contact: { before: "Email and other channels: ", link: "on the contact page" },
};

export const homeText: Record<Locale, typeof uk> = { uk, en };
