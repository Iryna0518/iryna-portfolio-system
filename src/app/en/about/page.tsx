import { PageFade } from "@/components/motion/PageFade";
import { siteText } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { aboutText } from "@/content/about";
import { AboutPage } from "@/sections/AboutPage";

export const metadata = pageMeta(aboutText.en.metaTitle, siteText.en.description);

export default function Page() {
  return (
    <PageFade>
      <AboutPage lang="en" />
    </PageFade>
  );
}
