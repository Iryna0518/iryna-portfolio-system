import { Line } from "@/components/motion/Line";
import { Reveal } from "@/components/motion/Reveal";
import { Words } from "@/components/motion/Words";
import Link from "next/link";
import { homeText } from "@/content/home";
import type { Locale } from "@/content/locale";
import { paths } from "@/content/site";

/** Головна: коротко про мене з посиланням на повну сторінку. */
export function HomeAbout({ lang }: { lang: Locale }) {
  const text = homeText[lang].about;

  return (
    <Reveal>
      <section id="about" aria-labelledby="home-about-title" className="px-6 pt-section">
        <div className="mx-auto flex max-w-content flex-col items-start gap-6">
          <Line />
          <h2 data-reveal="title" id="home-about-title" className="font-heading text-heading text-ink">
            <Words text={text.title} />
          </h2>
          <p data-reveal="item" className="text-lead text-ink-muted">{text.text}</p>
          <div data-reveal="item">
          <Link
            href={paths.about[lang]}
            className="rounded-control py-1 text-body text-ink underline underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selection"
          >
            {text.link}
          </Link>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
