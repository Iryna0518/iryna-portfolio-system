import type { Metadata } from "next";
import share from "@/assets/share.jpg";

/** Title, опис і картинка для шерингу звичайної сторінки. */
export function pageMeta(title: string, description: string): Metadata {
  return { title, description, openGraph: { title, description, images: [share.src] } };
}
