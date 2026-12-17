import type { Locale } from "@/content/locale";
import { AboutIntro } from "./AboutIntro";
import { Certificates } from "./Certificates";
import { HowIWork } from "./HowIWork";
import { Seeking } from "./Seeking";
import { Tools } from "./Tools";

export function AboutPage({ lang }: { lang: Locale }) {
  return (
    <main>
      <AboutIntro lang={lang} />
      <Certificates lang={lang} />
      <Tools lang={lang} />
      <HowIWork lang={lang} />
      <Seeking lang={lang} />
    </main>
  );
}
