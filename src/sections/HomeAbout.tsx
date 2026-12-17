import Link from "next/link";
import { homeText } from "@/content/home";
import type { Locale } from "@/content/locale";
import { paths } from "@/content/site";

/** Головна: коротко про мене з посиланням на повну сторінку. */
export function HomeAbout({ lang }: { lang: Locale }) {
  const text = homeText[lang].about;

  return (
    <section id="about" aria-labelledby="home-about-title" className="px-6 pt-section">
      <div className="mx-auto flex max-w-content flex-col items-start gap-6">
        <h2 id="home-about-title" className="font-heading text-heading text-ink">
          {text.title}
        </h2>
        <p className="text-lead text-ink-muted">{text.text}</p>
        <Link
          href={paths.about[lang]}
          className="rounded-control py-1 text-body text-ink underline underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selection"
        >
          {text.link}
        </Link>
      </div>
    </section>
  );
}
