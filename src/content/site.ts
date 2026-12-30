import type { Locale } from "./locale";

/** Адреса опублікованого сайту: для sitemap, canonical і мовних посилань. */
export const siteUrl = "https://iryna-portfolio-system.vercel.app";

export type NavKey = "home" | "works" | "process" | "about" | "contacts";

/** Адреси сторінок для кожної мови. */
export const paths = {
  home: { uk: "/", en: "/en" },
  work: { uk: "/work", en: "/en/work" },
  about: { uk: "/about", en: "/en/about" },
  contact: { uk: "/contact", en: "/en/contact" },
} as const;

/** Пункти меню з адресами: «Про мене» й «Контакти» ведуть на сторінки, решта на блоки головної. */
export function navItems(lang: Locale) {
  const home = paths.home[lang];
  const hrefs: Record<NavKey, string> = {
    home,
    works: paths.work[lang],
    process: `${home}#process`,
    about: paths.about[lang],
    contacts: paths.contact[lang],
  };
  return siteText[lang].nav.map((item) => ({ label: item.label, href: hrefs[item.key] }));
}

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
    nav: { label: string; key: NavKey }[];
  }
> = {
  uk: {
    title: "UI/UX-дизайнерка — портфоліо",
    description: "Портфоліо UI/UX-дизайнерки: кейси мобільних застосунків і вебсайтів, від дослідження до готових екранів.",
    navLabel: "Основна навігація",
    menu: "Меню",
    close: "Закрити",
    themeLabel: "Темна тема",
    nav: [
      { label: "Головна", key: "home" },
      { label: "Роботи", key: "works" },
      { label: "Процес", key: "process" },
      { label: "Про мене", key: "about" },
      { label: "Контакти", key: "contacts" },
    ],
  },
  en: {
    title: "UI/UX designer — portfolio",
    description: "UI/UX designer portfolio: mobile app and website case studies, from research to final screens.",
    navLabel: "Main navigation",
    menu: "Menu",
    close: "Close",
    themeLabel: "Dark theme",
    nav: [
      { label: "Home", key: "home" },
      { label: "Work", key: "works" },
      { label: "Process", key: "process" },
      { label: "About", key: "about" },
      { label: "Contact", key: "contacts" },
    ],
  },
};
