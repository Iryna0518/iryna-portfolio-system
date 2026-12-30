import { PageFade } from "@/components/motion/PageFade";
import { paths, siteText } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { HomePage } from "@/sections/HomePage";

export const metadata = pageMeta(siteText.uk.title, siteText.uk.description, paths.home, "uk");

export default function Page() {
  return (
    <PageFade>
      <HomePage lang="uk" />
    </PageFade>
  );
}
