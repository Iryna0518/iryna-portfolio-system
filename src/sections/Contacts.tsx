import { Line } from "@/components/motion/Line";
import { Reveal } from "@/components/motion/Reveal";
import { Words } from "@/components/motion/Words";
import Link from "next/link";
import { Button } from "@/components/Button";
import { contactChannels, contactText } from "@/content/contact";
import { homeText } from "@/content/home";
import type { Locale } from "@/content/locale";
import { paths } from "@/content/site";
import { ContactForm } from "./ContactForm";

export function Contacts({ lang }: { lang: Locale }) {
  const text = contactText[lang];
  const channels = contactChannels.filter((channel) => channel.href);

  return (
    <Reveal>
      <section id="contact" aria-labelledby="contacts-title" className="px-6 py-section">
        <div className="mx-auto grid max-w-content items-start gap-8 lg:grid-cols-2">
          <div className="flex flex-col items-start gap-6">
            <Line />
            <h2 data-reveal="title" id="contacts-title" className="font-heading text-heading text-ink">
              <Words text={text.title} />
            </h2>
            <p data-reveal="item" className="text-lead text-ink-muted">{text.lead}</p>
            {channels.length > 0 && (
              <ul className="flex flex-wrap gap-3">
                {channels.map((channel) => (
                  <li key={channel.label} data-reveal="item">
                    <Button variant="secondary" href={channel.href}>
                      {channel.label}
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="flex flex-col gap-4">
            <div data-reveal="item" className="rounded-card border border-line bg-surface p-6">
              <ContactForm lang={lang} />
            </div>
            <p data-reveal="item" className="text-body text-ink-muted">
              {homeText[lang].contact.before}
              <Link
                href={paths.contact[lang]}
                className="rounded-control text-ink underline underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selection"
              >
                {homeText[lang].contact.link}
              </Link>
            </p>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
