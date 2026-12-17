import type { Locale } from "@/content/locale";
import { ContactLinks } from "./ContactLinks";
import { ContactRequest } from "./ContactRequest";

export function ContactPage({ lang }: { lang: Locale }) {
  return (
    <main>
      <ContactLinks lang={lang} />
      <ContactRequest lang={lang} />
    </main>
  );
}
