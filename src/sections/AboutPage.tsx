import type { Locale } from "@/content/locale";
import { About, Seeking } from "./About";
import { Process } from "./Process";

export function AboutPage({ lang }: { lang: Locale }) {
  return (
    <main>
      <About lang={lang} />
      <div className="pt-section">
        <Process lang={lang} />
      </div>
      <Seeking lang={lang} />
    </main>
  );
}
