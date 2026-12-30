import { PageFade } from "@/components/motion/PageFade";
import { paths } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { contactPageText } from "@/content/contact";
import { ContactPage } from "@/sections/ContactPage";

export const metadata = pageMeta(contactPageText.uk.metaTitle, contactPageText.uk.metaDescription, paths.contact, "uk");

export default function Page() {
  return (
    <PageFade>
      <ContactPage lang="uk" />
    </PageFade>
  );
}
