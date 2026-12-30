import { PageFade } from "@/components/motion/PageFade";
import { workText } from "@/content/work";
import { paths } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { WorkIndex } from "@/sections/WorkIndex";

export const metadata = pageMeta(workText.uk.metaTitle, workText.uk.metaDescription, paths.work, "uk");

export default function Page() {
  return (
    <PageFade>
      <WorkIndex lang="uk" />
    </PageFade>
  );
}
