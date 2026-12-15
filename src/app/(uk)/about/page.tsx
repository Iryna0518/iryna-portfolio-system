import type { Metadata } from "next";
import { aboutText } from "@/content/about";
import { AboutPage } from "@/sections/AboutPage";

export const metadata: Metadata = { title: aboutText.uk.metaTitle };

export default function Page() {
  return <AboutPage lang="uk" />;
}
