import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCase, getCaseCards, getPublishedSlugs, workImage } from "@/lib/work";
import { WorkCase } from "@/sections/WorkCase";

// Невідому адресу віддаємо одразу з кодом 404, тому без Suspense
export const instant = false;

export async function generateStaticParams() {
  const slugs = await getPublishedSlugs();
  // Next вимагає хоча б один параметр, навіть коли опублікованих кейсів ще немає
  return (slugs.length ? slugs : ["__none__"]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  "use cache";
  const entry = await getCase((await params).slug);
  if (!entry) return {};
  const image = entry.shareImage ? await workImage(entry.shareImage) : null;
  return {
    title: entry.title,
    description: entry.summary,
    openGraph: { title: entry.title, description: entry.summary, images: image ? [image.src] : undefined },
  };
}

export default async function Page({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  if (!(await getCaseCards()).some((item) => item.slug === slug)) notFound();

  return (
    <main>
      <WorkCase slug={slug} lang="uk" />
    </main>
  );
}
