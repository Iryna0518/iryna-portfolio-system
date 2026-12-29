"use client";

import { Intro } from "@/components/motion/Intro";
import { Words } from "@/components/motion/Words";
import { useState } from "react";
import { Button } from "@/components/Button";
import { contactChannels, contactEmail, contactPageText, contactText, portfolioPdf } from "@/content/contact";
import { heroText } from "@/content/hero";
import type { Locale } from "@/content/locale";

/** «Контакти»: заголовок, пошта з копіюванням, профілі й PDF з портфоліо. */
export function ContactLinks({ lang }: { lang: Locale }) {
  const text = contactPageText[lang];
  const channels = contactChannels.filter((channel) => channel.href);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
    } catch {
      // Буфер обміну недоступний: адресу видно текстом, її можна виділити
      setCopied(false);
    }
  };

  return (
    <Intro>
      <section id="contact-links" aria-labelledby="contact-title" className="px-6 pt-section">
        <div className="mx-auto grid max-w-content items-center gap-8 lg:grid-cols-2">
          <div className="flex flex-col items-start gap-6">
            <p data-intro="label" className="rounded-control border border-line bg-surface px-4 py-2 text-body-sm text-ink">
              {heroText[lang].status}
            </p>
            <h1 data-intro="title" id="contact-title" className="font-heading text-heading text-ink lg:text-display">
              <Words text={text.title} />
            </h1>
            <p data-intro="text" className="text-lead text-ink-muted">{contactText[lang].lead}</p>
            <p data-intro="text" className="text-body text-ink">{text.reply}</p>
            <div data-intro="actions">
              <Button href={portfolioPdf} size="lg">
                {text.pdf}
              </Button>
            </div>
          </div>

          <div data-intro="media" className="flex flex-col gap-4 rounded-panel bg-accent-soft p-4 md:p-8">
            <div className="flex flex-col items-start gap-4 rounded-card bg-surface p-4 md:p-6">
              <span className="font-mono text-caption text-accent">{contactText[lang].labels.email}</span>
              <a
                href={`mailto:${contactEmail}`}
                className="break-all rounded-control font-heading text-lead text-ink underline underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selection"
              >
                {contactEmail}
              </a>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="secondary" onClick={copy}>
                  {text.copy}
                </Button>
                <span role="status" className="text-body-sm text-ink-muted">
                  {copied ? text.copied : ""}
                </span>
              </div>
            </div>
            <ul className="grid gap-4 md:grid-cols-2">
              {channels.map((channel, index) => (
                <li key={channel.label} className="flex flex-col items-start gap-6 rounded-card bg-surface p-4 md:p-6">
                  <span className="font-mono text-caption text-accent">{`0${index + 1}`}</span>
                  <Button variant="secondary" href={channel.href}>
                    {channel.label}
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </Intro>
  );
}
