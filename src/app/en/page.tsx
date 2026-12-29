import { siteText } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { HomePage } from "@/sections/HomePage";

export const metadata = pageMeta(siteText.en.title, siteText.en.description);

export default function Page() {
  return <HomePage lang="en" />;
}
