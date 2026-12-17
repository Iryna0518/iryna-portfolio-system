import Link from "next/link";
import { aboutText } from "@/content/about";
import type { Locale } from "@/content/locale";
import { paths } from "@/content/site";

/** «Про мене»: коротко про процес, з посиланням на повний блок головної. */
export function HowIWork({ lang }: { lang: Locale }) {
  const text = aboutText[lang].process;

  return (
    <section id="about-process" aria-labelledby="about-process-title" className="px-6 pt-section">
      <div className="mx-auto flex max-w-content flex-col items-start gap-6">
        <h2 id="about-process-title" className="font-heading text-heading text-ink">
          {text.title}
        </h2>
        <p className="text-lead text-ink-muted">{text.text}</p>
        <Link
          href={`${paths.home[lang]}#process`}
          className="rounded-control py-1 text-body text-ink underline underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selection"
        >
          {text.link}
        </Link>
      </div>
    </section>
  );
}
