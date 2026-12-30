import { PageFade } from "@/components/motion/PageFade";
import { paths } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { contactPageText } from "@/content/contact";
import { ContactPage } from "@/sections/ContactPage";

export const metadata = pageMeta(contactPageText.en.metaTitle, contactPageText.en.metaDescription, paths.contact, "en");

export default function Page() {
  return (
    <PageFade>
      <ContactPage lang="en" />
    </PageFade>
  );
}
