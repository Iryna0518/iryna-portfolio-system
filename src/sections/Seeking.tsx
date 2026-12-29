import { Line } from "@/components/motion/Line";
import { Reveal } from "@/components/motion/Reveal";
import { Words } from "@/components/motion/Words";
import { Button } from "@/components/Button";
import { aboutText } from "@/content/about";
import type { Locale } from "@/content/locale";
import { paths } from "@/content/site";

/** «Про мене»: яку роботу шукаю, із закликом написати. */
export function Seeking({ lang }: { lang: Locale }) {
  const text = aboutText[lang];

  return (
    <Reveal>
      <section id="about-cta" aria-labelledby="seeking-title" className="px-6 py-section">
        <div className="mx-auto flex max-w-content flex-col items-start gap-6">
          <Line />
          <h2 data-reveal="title" id="seeking-title" className="font-heading text-heading text-ink">
            <Words text={text.seeking.title} />
          </h2>
          <p data-reveal="item" className="text-lead text-ink-muted">{text.seeking.text}</p>
          <div data-reveal="item">
            <Button size="lg" href={paths.contact[lang]}>
              {text.write}
            </Button>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
