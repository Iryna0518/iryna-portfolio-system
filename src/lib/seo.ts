import type { Metadata } from "next";
import share from "@/assets/share.jpg";
import type { Locale } from "@/content/locale";

/** Canonical і пара мовних версій сторінки. */
export function languageLinks(path: Record<Locale, string>, lang: Locale): Metadata["alternates"] {
  return { canonical: path[lang], languages: { uk: path.uk, en: path.en, "x-default": path.uk } };
}

/** Title, опис, мовні посилання й картинка для шерингу звичайної сторінки. */
export function pageMeta(title: string, description: string, path: Record<Locale, string>, lang: Locale): Metadata {
  return { title, description, alternates: languageLinks(path, lang), openGraph: { title, description, images: [share.src] } };
}
