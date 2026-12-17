import { aboutText } from "@/content/about";
import type { Locale } from "@/content/locale";

/** «Про мене»: інструменти. */
export function Tools({ lang }: { lang: Locale }) {
  const text = aboutText[lang].tools;

  return (
    <section id="about-tools" aria-labelledby="tools-title" className="px-6 pt-section">
      <div className="mx-auto flex max-w-content flex-col gap-6">
        <h2 id="tools-title" className="font-heading text-heading text-ink">
          {text.title}
        </h2>
        <p className="text-lead text-ink-muted">{text.text}</p>
      </div>
    </section>
  );
}
