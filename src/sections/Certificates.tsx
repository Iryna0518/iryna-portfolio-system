import { aboutText } from "@/content/about";
import type { Locale } from "@/content/locale";

/** «Про мене»: сертифікати. */
export function Certificates({ lang }: { lang: Locale }) {
  const text = aboutText[lang].certificates;

  return (
    <section id="about-education" aria-labelledby="certificates-title" className="px-6 pt-section">
      <div className="mx-auto flex max-w-content flex-col gap-6">
        <h2 id="certificates-title" className="font-heading text-heading text-ink">
          {text.title}
        </h2>
        <p className="text-lead text-ink-muted">{text.text}</p>
        <ul className="grid gap-6 md:grid-cols-3">
          {text.items.map((item) => (
            <li
              key={item}
              className="rounded-card border border-line bg-surface p-6 font-heading text-lead text-ink"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
