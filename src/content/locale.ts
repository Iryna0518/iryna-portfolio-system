export type Locale = "uk" | "en";

/** Мова сторінки за її адресою: /en і все під ним англійською. */
export function localeFromPath(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "uk";
}
