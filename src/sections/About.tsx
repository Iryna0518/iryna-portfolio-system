import { Button } from "@/components/Button";
import { aboutText } from "@/content/about";
import type { Locale } from "@/content/locale";
import { paths } from "@/content/site";

/** Сторінка «Про мене»: хто я, навчання, інструменти, що шукаю. «Як я працюю» додає Process. */
export function About({ lang }: { lang: Locale }) {
  const text = aboutText[lang];
  const card = "flex flex-col gap-3 rounded-card border border-line bg-surface p-6";

  return (
    <section aria-labelledby="about-title" className="px-6 pt-section">
      <div className="mx-auto flex max-w-content flex-col gap-8">
        <div className="flex max-w-3xl flex-col items-start gap-6">
          <h1 id="about-title" className="font-heading text-heading text-ink lg:text-display">
            {text.title}
          </h1>
          <p className="text-lead text-ink-muted">{text.lead}</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div className={card}>
            <h2 className="font-heading text-lead text-ink">{text.certificates.title}</h2>
            <p className="text-body text-ink-muted">{text.certificates.text}</p>
            <ul className="flex flex-wrap gap-3">
              {text.certificates.items.map((item) => (
                <li
                  key={item}
                  className="rounded-control border border-line px-4 py-2 font-mono text-caption text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className={card}>
            <h2 className="font-heading text-lead text-ink">{text.tools.title}</h2>
            <p className="text-body text-ink-muted">{text.tools.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Блок «Яку роботу шукаю» з закликом написати. */
export function Seeking({ lang }: { lang: Locale }) {
  const text = aboutText[lang];

  return (
    <section aria-labelledby="seeking-title" className="px-6 py-section">
      <div className="mx-auto flex max-w-content flex-col items-start gap-6">
        <h2 id="seeking-title" className="font-heading text-heading text-ink">
          {text.seeking.title}
        </h2>
        <p className="max-w-3xl text-lead text-ink-muted">{text.seeking.text}</p>
        <Button size="lg" href={`${paths.home[lang]}#contacts`}>
          {text.write}
        </Button>
      </div>
    </section>
  );
}
