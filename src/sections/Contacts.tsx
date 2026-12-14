import { Button } from "@/components/Button";
import { contactChannels, contactText } from "@/content/contact";
import type { Locale } from "@/content/locale";
import { ContactForm } from "./ContactForm";

export function Contacts({ lang }: { lang: Locale }) {
  const text = contactText[lang];
  const channels = contactChannels.filter((channel) => channel.href);

  return (
    <section id="contacts" aria-labelledby="contacts-title" className="px-6 py-section">
      <div className="mx-auto grid max-w-content items-start gap-8 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-6">
          <h2 id="contacts-title" className="font-heading text-heading text-ink">
            {text.title}
          </h2>
          <p className="text-lead text-ink-muted">{text.lead}</p>
          {channels.length > 0 && (
            <ul className="flex flex-wrap gap-3">
              {channels.map((channel) => (
                <li key={channel.label}>
                  <Button variant="secondary" href={channel.href}>
                    {channel.label}
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="rounded-card border border-line bg-surface p-6">
          <ContactForm lang={lang} />
        </div>
      </div>
    </section>
  );
}
