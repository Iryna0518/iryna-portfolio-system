import type { Locale } from "@/content/locale";
import { Contacts } from "./Contacts";
import { Hero } from "./Hero";
import { HomeAbout } from "./HomeAbout";
import { Process } from "./Process";

export function HomePage({ lang }: { lang: Locale }) {
  return (
    <main>
      <Hero lang={lang} />
      <Process lang={lang} />
      <HomeAbout lang={lang} />
      <Contacts lang={lang} />
    </main>
  );
}
