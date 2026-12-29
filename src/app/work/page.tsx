import { workText } from "@/content/work";
import { pageMeta } from "@/lib/seo";
import { WorkIndex } from "@/sections/WorkIndex";

export const metadata = pageMeta(workText.uk.metaTitle, workText.uk.metaDescription);

export default function Page() {
  return <WorkIndex lang="uk" />;
}
