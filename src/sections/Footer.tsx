import { Button } from "@/components/Button";
import { contactChannels, contactEmail, footerText } from "@/content/contact";
import type { Locale } from "@/content/locale";

/** Футер з контактами: на кожній сторінці. Канали без посилання не показуємо. */
export function Footer({ lang }: { lang: Locale }) {
  const text = footerText[lang];
  const channels = contactChannels.filter((channel) => channel.href);

  return (
    <footer aria-labelledby="footer-title" className="px-6 py-8">
      <div className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
        <h2 id="footer-title" className="font-heading text-lead text-ink">
          {text.title}
        </h2>
        <ul className="flex flex-wrap items-center gap-3">
          {channels.map((channel) => (
            <li key={channel.label}>
              <Button variant="secondary" href={channel.href}>
                {channel.label}
              </Button>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${contactEmail}`}
              className="rounded-control text-body text-ink underline underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selection"
            >
              {contactEmail}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
