import { aboutText } from "@/content/about";
import { contactText } from "@/content/contact";
import type { Locale } from "@/content/locale";
import { ContactForm } from "./ContactForm";

/** «Контакти»: форма заявки, та сама, що на головній. */
export function ContactRequest({ lang }: { lang: Locale }) {
  return (
    <section id="contact-form" aria-labelledby="contact-form-title" className="px-6 py-section">
      <div className="mx-auto grid max-w-content items-start gap-8 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-6">
          <h2 id="contact-form-title" className="font-heading text-heading text-ink">
            {contactText[lang].title}
          </h2>
          <p className="text-lead text-ink-muted">{aboutText[lang].seeking.text}</p>
        </div>
        <div className="rounded-card border border-line bg-surface p-6">
          <ContactForm lang={lang} />
        </div>
      </div>
    </section>
  );
}
