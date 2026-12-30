import type { MetadataRoute } from "next";
import { paths, siteUrl } from "@/content/site";
import { getPublishedSlugs } from "@/lib/work";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getPublishedSlugs();
  const pages = [
    ...Object.values(paths),
    ...slugs.map((slug) => ({ uk: `${paths.work.uk}/${slug}`, en: `${paths.work.en}/${slug}` })),
  ];
  return pages.flatMap((page) => {
    const languages = { uk: `${siteUrl}${page.uk}`, en: `${siteUrl}${page.en}` };
    return [languages.uk, languages.en].map((url) => ({ url, alternates: { languages } }));
  });
}
