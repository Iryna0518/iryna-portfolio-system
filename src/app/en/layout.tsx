import type { Metadata } from "next";
import { siteText } from "@/content/site";

export const metadata: Metadata = {
  title: siteText.en.title,
  description: siteText.en.description,
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <div lang="en">{children}</div>;
}
