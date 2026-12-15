import type { Locale } from "@/content/locale";
import { Contacts } from "./Contacts";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Process } from "./Process";

export function HomePage({ lang }: { lang: Locale }) {
  return (
    <>
      <Header lang={lang} />
      <main>
        <Hero lang={lang} />
        <Process lang={lang} />
        <Contacts lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
