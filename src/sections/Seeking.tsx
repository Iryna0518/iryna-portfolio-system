import { Button } from "@/components/Button";
import { aboutText } from "@/content/about";
import type { Locale } from "@/content/locale";
import { paths } from "@/content/site";

/** «Про мене»: яку роботу шукаю, із закликом написати. */
export function Seeking({ lang }: { lang: Locale }) {
  const text = aboutText[lang];

  return (
    <section id="about-cta" aria-labelledby="seeking-title" className="px-6 py-section">
      <div className="mx-auto flex max-w-content flex-col items-start gap-6">
        <h2 id="seeking-title" className="font-heading text-heading text-ink">
          {text.seeking.title}
        </h2>
        <p className="text-lead text-ink-muted">{text.seeking.text}</p>
        <Button size="lg" href={paths.contact[lang]}>
          {text.write}
        </Button>
      </div>
    </section>
  );
}
