import { Line } from "@/components/motion/Line";
import { Reveal } from "@/components/motion/Reveal";
import { Words } from "@/components/motion/Words";
import { aboutText } from "@/content/about";
import type { Locale } from "@/content/locale";

/** «Про мене»: інструменти. */
export function Tools({ lang }: { lang: Locale }) {
  const text = aboutText[lang].tools;

  return (
    <Reveal>
      <section id="about-tools" aria-labelledby="tools-title" className="px-6 pt-section">
        <div className="mx-auto flex max-w-content flex-col gap-6">
          <Line />
          <h2 data-reveal="title" id="tools-title" className="font-heading text-heading text-ink">
            <Words text={text.title} />
          </h2>
          <p data-reveal="item" className="text-lead text-ink-muted">{text.text}</p>
        </div>
      </section>
    </Reveal>
  );
}
