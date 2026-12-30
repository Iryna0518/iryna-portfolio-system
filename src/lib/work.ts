import { createReader } from "@keystatic/core/reader";
import { createGitHubReader } from "@keystatic/core/reader/github";
import type { StaticImageData } from "next/image";
import config, { repo } from "../../keystatic.config";
import type { Locale } from "@/content/locale";
import type { Preview } from "./preview";

const local = createReader(process.cwd(), config);

/** Звичайно читаємо файли з деплою, а в превʼю останній коміт із GitHub. */
function reader(preview: Preview | null) {
  return preview?.token ? createGitHubReader(config, { repo, token: preview.token, ref: preview.ref }) : local;
}

/** Адреси опублікованих кейсів: для статичних сторінок. */
export async function getPublishedSlugs() {
  "use cache";
  const all = await local.collections.work.all();
  return all.filter(({ entry }) => !entry.draft).map(({ slug }) => slug);
}

// "use cache": файли читаються під час збірки, і сторінки виходять статичними.
// У режимі превʼю кеш обходиться, і разом з опублікованими видно чернетки.
/** Кейси для карток, за полем «Order». */
export async function getCaseCards(preview: Preview | null, lang: Locale = "uk") {
  "use cache";
  const all = await reader(preview).collections.work.all();
  return all
    .filter(({ entry }) => preview || !entry.draft)
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0))
    .map(({ slug, entry }) => ({
      slug,
      ...caseFields(entry, lang),
      year: entry.year,
      cover: entry.cover,
    }));
}

type CaseEntry = NonNullable<Awaited<ReturnType<typeof local.collections.work.read>>>;

/** Тексти кейсу потрібною мовою. Незаповнене англійське поле замінюється українським. */
export function caseFields(entry: Omit<CaseEntry, "title" | "content" | "contentEn"> & { title: string }, lang: Locale) {
  const en = lang === "en";
  return {
    title: (en && entry.titleEn) || entry.title,
    summary: (en && entry.summaryEn) || entry.summary,
    role: (en && entry.roleEn) || entry.role,
    tags: [...(en && entry.tagsEn.length ? entry.tagsEn : entry.tags)],
    coverAlt: (en && entry.coverAltEn) || entry.coverAlt,
  };
}

/** Один кейс. Викликати всередині "use cache". */
export async function getCase(slug: string, preview: Preview | null) {
  if (!(await getCaseCards(preview)).some((item) => item.slug === slug)) return null;
  return reader(preview).collections.work.read(slug);
}

// placeholder.png у теці не видаляти: без жодного файлу там збірка не проходить

/**
 * Картинка з Keystatic ("@/assets/work/…"). Звичайно це статичний імпорт Next,
 * а в превʼю з GitHub пряма адреса: нової картинки в деплої ще немає.
 */
export async function workImage(path: string, preview: Preview | null = null): Promise<StaticImageData> {
  const file = path.replace("@/assets/work/", "");
  if (preview?.ref) {
    // Розміри умовні: справжні пропорції браузер бере з самої картинки (h-auto)
    return { src: `https://raw.githubusercontent.com/${repo}/${preview.ref}/src/assets/work/${file}`, width: 1500, height: 1000 };
  }
  return (await import(`@/assets/work/${file}`)).default;
}
