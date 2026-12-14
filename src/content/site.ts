import type { Locale } from "./locale";

/** Тексти сторінки, шапки та перемикачів. Англійські варто вичитати. */
export const siteText: Record<
  Locale,
  {
    title: string;
    description: string;
    navLabel: string;
    menu: string;
    close: string;
    themeLabel: string;
    nav: { label: string; href: string }[];
  }
> = {
  uk: {
    title: "Ірина ШТ — UI/UX-дизайнерка",
    description: "Портфоліо UI/UX-дизайнерки Ірини ШТ",
    navLabel: "Основна навігація",
    menu: "Меню",
    close: "Закрити",
    themeLabel: "Темна тема",
    nav: [
      { label: "Роботи", href: "#works" },
      { label: "Процес", href: "#process" },
      { label: "Про мене", href: "#about" },
      { label: "Контакти", href: "#contacts" },
    ],
  },
  en: {
    title: "Iryna SHT — UI/UX designer",
    description: "Portfolio of Iryna SHT, UI/UX designer",
    navLabel: "Main navigation",
    menu: "Menu",
    close: "Close",
    themeLabel: "Dark theme",
    nav: [
      { label: "Work", href: "#works" },
      { label: "Process", href: "#process" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contacts" },
    ],
  },
};
