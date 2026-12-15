import type { Locale } from "@/content/locale";
import { Contacts } from "./Contacts";
import { Hero } from "./Hero";
import { Process } from "./Process";

export function HomePage({ lang }: { lang: Locale }) {
  return (
    <main>
      <Hero lang={lang} />
      <Process lang={lang} />
      <Contacts lang={lang} />
    </main>
  );
}
