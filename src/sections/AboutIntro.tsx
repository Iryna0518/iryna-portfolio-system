import { aboutText } from "@/content/about";
import type { Locale } from "@/content/locale";

/** «Про мене»: заголовок сторінки й позиціонування. */
export function AboutIntro({ lang }: { lang: Locale }) {
  const text = aboutText[lang];

  return (
    <section id="about-intro" aria-labelledby="about-title" className="px-6 pt-section">
      <div className="mx-auto flex max-w-content flex-col items-start gap-6">
        <h1 id="about-title" className="font-heading text-heading text-ink lg:text-display">
          {text.title}
        </h1>
        <p className="text-lead text-ink-muted">{text.lead}</p>
      </div>
    </section>
  );
}
