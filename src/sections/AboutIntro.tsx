import { Intro } from "@/components/motion/Intro";
import { Words } from "@/components/motion/Words";
import { aboutText } from "@/content/about";
import type { Locale } from "@/content/locale";

/** «Про мене»: заголовок сторінки й позиціонування. */
export function AboutIntro({ lang }: { lang: Locale }) {
  const text = aboutText[lang];

  return (
    <Intro>
      <section id="about-intro" aria-labelledby="about-title" className="px-6 pt-section">
        <div className="mx-auto flex max-w-content flex-col items-start gap-6">
          <h1 data-intro="title" id="about-title" className="font-heading text-heading text-ink lg:text-display">
            <Words text={text.title} />
          </h1>
          <p data-intro="text" className="text-lead text-ink-muted">{text.lead}</p>
        </div>
      </section>
    </Intro>
  );
}
