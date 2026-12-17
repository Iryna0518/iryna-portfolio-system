import type { Locale } from "@/content/locale";
import { AboutIntro } from "./AboutIntro";
import { Certificates } from "./Certificates";
import { Process } from "./Process";
import { Seeking } from "./Seeking";
import { Tools } from "./Tools";

export function AboutPage({ lang }: { lang: Locale }) {
  return (
    <main>
      <AboutIntro lang={lang} />
      <Certificates lang={lang} />
      <Tools lang={lang} />
      <div className="pt-section">
        <Process lang={lang} />
      </div>
      <Seeking lang={lang} />
    </main>
  );
}
