import { Line } from "@/components/motion/Line";
import { Reveal } from "@/components/motion/Reveal";
import { Words } from "@/components/motion/Words";
import { aboutText } from "@/content/about";
import { contactText } from "@/content/contact";
import type { Locale } from "@/content/locale";
import { ContactForm } from "./ContactForm";

/** «Контакти»: форма заявки, та сама, що на головній. */
export function ContactRequest({ lang }: { lang: Locale }) {
  return (
    <Reveal>
      <section id="contact-form" aria-labelledby="contact-form-title" className="px-6 py-section">
        <div className="mx-auto grid max-w-content items-start gap-8 lg:grid-cols-2">
          <div className="flex flex-col items-start gap-6">
            <Line />
            <h2 data-reveal="title" id="contact-form-title" className="font-heading text-heading text-ink">
              <Words text={contactText[lang].title} />
            </h2>
            <p data-reveal="item" className="text-lead text-ink-muted">{aboutText[lang].seeking.text}</p>
          </div>
          <div data-reveal="item" className="rounded-card border border-line bg-surface p-6">
            <ContactForm lang={lang} />
          </div>
        </div>
      </section>
    </Reveal>
  );
}
