import type { Locale } from "@/content/locale";
import { About, Seeking } from "./About";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Process } from "./Process";

export function AboutPage({ lang }: { lang: Locale }) {
  return (
    <>
      <Header lang={lang} page="about" />
      <main>
        <About lang={lang} />
        <div className="pt-section">
          <Process lang={lang} />
        </div>
        <Seeking lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
