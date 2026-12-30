import { PageFade } from "@/components/motion/PageFade";
import { workText } from "@/content/work";
import { paths } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { WorkIndex } from "@/sections/WorkIndex";

export const metadata = pageMeta(workText.en.metaTitle, workText.en.metaDescription, paths.work, "en");

export default function Page() {
  return (
    <PageFade>
      <WorkIndex lang="en" />
    </PageFade>
  );
}
