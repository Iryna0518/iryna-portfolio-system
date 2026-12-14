import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Navigation } from "@/components/Navigation";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { Locale } from "@/content/locale";
import { siteText } from "@/content/site";

export function Header({ lang }: { lang: Locale }) {
  const text = siteText[lang];

  return (
    <header className="px-6 py-6">
      <div className="mx-auto flex max-w-content items-center justify-between gap-4">
        <div className="flex-1">
          <Navigation items={text.nav} label={text.navLabel} menuLabel={text.menu} closeLabel={text.close} />
        </div>
        <div className="flex items-center gap-3">
          <LanguageSwitch lang={lang} />
          <ThemeToggle label={text.themeLabel} />
        </div>
      </div>
    </header>
  );
}
