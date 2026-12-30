"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Navigation } from "@/components/Navigation";
import { ThemeToggle } from "@/components/ThemeToggle";
import { localeFromPath } from "@/content/locale";
import { navItems, paths, siteText } from "@/content/site";

/** Шапка стоїть у спільній оболонці, тому сторінку визначає за адресою. */
export function Header() {
  const pathname = usePathname();
  const lang = localeFromPath(pathname);
  const text = siteText[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Адмінка Keystatic має власний інтерфейс на весь екран
  if (pathname.startsWith("/keystatic")) return null;

  // Та сама сторінка іншою мовою: кейси мають однакову адресу під /work і /en/work
  const page = pathname === paths.about[lang] ? "about" : pathname === paths.contact[lang] ? "contact" : "home";
  const rest = pathname.startsWith(paths.work[lang]) ? pathname.slice(paths.work[lang].length) : null;
  const switchPaths = rest === null ? paths[page] : { uk: paths.work.uk + rest, en: paths.work.en + rest };

  return (
    <header id="nav" className="px-6 py-6">
      <div className="mx-auto flex max-w-content items-center justify-between gap-4">
        <div className="flex-1">
          <Navigation items={navItems(lang)} activeHref={pathname} label={text.navLabel} menuLabel={text.menu} closeLabel={text.close} />
        </div>
        <div className="flex items-center gap-3">
          <LanguageSwitch lang={lang} paths={switchPaths} />
          <ThemeToggle label={text.themeLabel} />
        </div>
      </div>
    </header>
  );
}
