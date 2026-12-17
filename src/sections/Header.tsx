"use client";

import { usePathname } from "next/navigation";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Navigation } from "@/components/Navigation";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { Locale } from "@/content/locale";
import { navItems, paths, siteText } from "@/content/site";

/** Шапка стоїть у спільній оболонці, тому сторінку визначає за адресою. */
export function Header({ lang }: { lang: Locale }) {
  const text = siteText[lang];
  const pathname = usePathname();
  const page = pathname === paths.about[lang] ? "about" : pathname === paths.contact[lang] ? "contact" : "home";

  return (
    <header className="px-6 py-6">
      <div className="mx-auto flex max-w-content items-center justify-between gap-4">
        <div className="flex-1">
          <Navigation items={navItems(lang)} activeHref={page === "home" ? undefined : paths[page][lang]} label={text.navLabel} menuLabel={text.menu} closeLabel={text.close} />
        </div>
        <div className="flex items-center gap-3">
          <LanguageSwitch lang={lang} paths={paths[page]} />
          <ThemeToggle label={text.themeLabel} />
        </div>
      </div>
    </header>
  );
}
