import type { Metadata } from "next";
import { contactPageText } from "@/content/contact";
import { ContactPage } from "@/sections/ContactPage";

export const metadata: Metadata = { title: contactPageText.uk.metaTitle };

export default function Page() {
  return <ContactPage lang="uk" />;
}
