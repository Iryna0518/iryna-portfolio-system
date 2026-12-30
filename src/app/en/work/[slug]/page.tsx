import type { Metadata } from "next";
import { PageFade } from "@/components/motion/PageFade";
import { notFound } from "next/navigation";
import { paths } from "@/content/site";
import { languageLinks } from "@/lib/seo";
import { getPreview, type Preview } from "@/lib/preview";
import { caseFields, getCase, getCaseCards, getPublishedSlugs, workImage } from "@/lib/work";
import { WorkCase } from "@/sections/WorkCase";

// Невідому адресу віддаємо одразу з кодом 404, тому без Suspense
export const instant = false;

export async function generateStaticParams() {
  const slugs = await getPublishedSlugs();
  // Next вимагає хоча б один параметр, навіть коли опублікованих кейсів ще немає
  return (slugs.length ? slugs : ["__none__"]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/en/work/[slug]">): Promise<Metadata> {
  return caseMetadata((await params).slug, await getPreview());
}

async function caseMetadata(slug: string, preview: Preview | null): Promise<Metadata> {
  "use cache";
  const entry = await getCase(slug, preview);
  if (!entry) return {};
  const image = entry.shareImage ? await workImage(entry.shareImage, preview) : null;
  const { title, summary } = caseFields(entry, "en");
  return {
    title,
    description: summary,
    alternates: languageLinks({ uk: `${paths.work.uk}/${slug}`, en: `${paths.work.en}/${slug}` }, "en"),
    openGraph: { title, description: summary, images: image ? [image.src] : undefined },
  };
}

export default async function Page({ params }: PageProps<"/en/work/[slug]">) {
  const { slug } = await params;
  const preview = await getPreview();
  if (!(await getCaseCards(preview)).some((item) => item.slug === slug)) notFound();

  return (
    <PageFade>
      <main>
        <WorkCase slug={slug} lang="en" preview={preview} />
      </main>
    </PageFade>
  );
}
