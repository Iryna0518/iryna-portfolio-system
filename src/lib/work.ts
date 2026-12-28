import { createReader } from "@keystatic/core/reader";
import type { StaticImageData } from "next/image";
import config from "../../keystatic.config";

const reader = createReader(process.cwd(), config);

// Чернетки видно лише локально, щоб переглянути кейс перед публікацією
const showDrafts = process.env.NODE_ENV === "development";

// "use cache": файли читаються під час збірки, і сторінки кейсів виходять статичними
export async function getCaseSlugs() {
  "use cache";
  const all = await reader.collections.work.all();
  return all.filter(({ entry }) => showDrafts || !entry.draft).map(({ slug }) => slug);
}

export async function getCase(slug: string) {
  if (!(await getCaseSlugs()).includes(slug)) return null;
  return reader.collections.work.read(slug);
}

/** Опубліковані кейси для карток, за полем «Order». */
export async function getCaseCards() {
  "use cache";
  const slugs = await getCaseSlugs();
  const all = await reader.collections.work.all();
  return all
    .filter(({ slug }) => slugs.includes(slug))
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0))
    .map(({ slug, entry }) => ({ slug, title: entry.title, summary: entry.summary, cover: entry.cover }));
}

// placeholder.png у теці не видаляти: без жодного файлу там збірка не проходить

/** Картинка з Keystatic ("@/assets/work/…") як статичний імпорт Next. */
export async function workImage(path: string): Promise<StaticImageData> {
  const file = path.replace("@/assets/work/", "");
  return (await import(`@/assets/work/${file}`)).default;
}
