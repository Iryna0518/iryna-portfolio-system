import type { Locale } from "./locale";

/** Тексти блоку «Як я працюю». Чернетки: перевір і заміни своїми. */
const uk = {
  title: "Як я працюю",
  hint: "відкрий крок",
  steps: [
    { name: "Проблема", text: "Визначаю, хто і що хоче зробити та що заважає." },
    { name: "Конкуренти", text: "Дивлюся, як це вирішують інші і де незручно." },
    { name: "Персони й CJM", text: "Простежую шлях користувача і його труднощі." },
    { name: "Вайрфрейми", text: "Швидко перевіряю структуру екранів." },
    { name: "UI", text: "Оформлюю екрани та їхні стани." },
    { name: "Прототип", text: "Збираю компоненти, стилі й клікабельний прототип." },
  ],
};

const en: typeof uk = {
  title: "How I work",
  hint: "open a step",
  steps: [
    { name: "Problem", text: "I define who wants to do what, and what gets in the way." },
    { name: "Competitors", text: "I look at how others solve it and where it gets awkward." },
    { name: "Personas & CJM", text: "I trace the user’s journey and pain points." },
    { name: "Wireframes", text: "I quickly test the structure of the screens." },
    { name: "UI", text: "I design the screens and their states." },
    { name: "Prototype", text: "I assemble components, styles and a clickable prototype." },
  ],
};

export const processText: Record<Locale, typeof uk> = { uk, en };
