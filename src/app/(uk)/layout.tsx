import type { Metadata } from "next";
import { siteText } from "@/content/site";
import { RootShell } from "../RootShell";

export const metadata: Metadata = {
  title: siteText.uk.title,
  description: siteText.uk.description,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="uk">{children}</RootShell>;
}
