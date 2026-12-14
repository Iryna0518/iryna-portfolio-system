import type { Metadata } from "next";
import { siteText } from "@/content/site";
import { RootShell } from "../RootShell";

export const metadata: Metadata = {
  title: siteText.en.title,
  description: siteText.en.description,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
