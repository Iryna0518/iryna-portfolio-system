import { createReader } from "@keystatic/core/reader";
import type { StaticImageData } from "next/image";
import { draftMode } from "next/headers";
import config from "../../keystatic.config";

const reader = createReader(process.cwd(), config);

/** Адреси опублікованих кейсів: для статичних сторінок. */
export async function getPublishedSlugs() {
  "use cache";
  const all = await reader.collections.work.all();
  return all.filter(({ entry }) => !entry.draft).map(({ slug }) => slug);
}

// "use cache": файли читаються під час збірки, і сторінки виходять статичними.
// У режимі превʼю кеш обходиться, і разом з опублікованими видно чернетки.
/** Кейси для карток, за полем «Order». */
export async function getCaseCards() {
  "use cache";
  const { isEnabled } = await draftMode();
  const all = await reader.collections.work.all();
  return all
    .filter(({ entry }) => isEnabled || !entry.draft)
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0))
    .map(({ slug, entry }) => ({
      slug,
      title: entry.title,
      summary: entry.summary,
      role: entry.role,
      year: entry.year,
      tags: [...entry.tags],
      cover: entry.cover,
      coverAlt: entry.coverAlt,
    }));
}

export async function getCase(slug: string) {
  if (!(await getCaseCards()).some((item) => item.slug === slug)) return null;
  return reader.collections.work.read(slug);
}

// placeholder.png у теці не видаляти: без жодного файлу там збірка не проходить

/** Картинка з Keystatic ("@/assets/work/…") як статичний імпорт Next. */
export async function workImage(path: string): Promise<StaticImageData> {
  const file = path.replace("@/assets/work/", "");
  return (await import(`@/assets/work/${file}`)).default;
}
