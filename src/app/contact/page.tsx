import { PageFade } from "@/components/motion/PageFade";
import { siteText } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { contactPageText } from "@/content/contact";
import { ContactPage } from "@/sections/ContactPage";

export const metadata = pageMeta(contactPageText.uk.metaTitle, siteText.uk.description);

export default function Page() {
  return (
    <PageFade>
      <ContactPage lang="uk" />
    </PageFade>
  );
}
