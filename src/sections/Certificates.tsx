import { Line } from "@/components/motion/Line";
import { Reveal } from "@/components/motion/Reveal";
import { Words } from "@/components/motion/Words";
import { aboutText } from "@/content/about";
import type { Locale } from "@/content/locale";

/** «Про мене»: сертифікати. */
export function Certificates({ lang }: { lang: Locale }) {
  const text = aboutText[lang].certificates;

  return (
    <Reveal>
      <section id="about-education" aria-labelledby="certificates-title" className="px-6 pt-section">
        <div className="mx-auto flex max-w-content flex-col gap-6">
          <Line />
          <h2 data-reveal="title" id="certificates-title" className="font-heading text-heading text-ink">
            <Words text={text.title} />
          </h2>
          <p data-reveal="item" className="text-lead text-ink-muted">{text.text}</p>
          <ul className="grid gap-6 md:grid-cols-3">
            {text.items.map((item) => (
              <li
                data-reveal="item"
                key={item}
                className="rounded-card border border-line bg-surface p-6 font-heading text-lead text-ink"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Reveal>
  );
}
