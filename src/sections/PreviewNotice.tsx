"use client";

import { usePathname } from "next/navigation";
import { Button } from "@/components/Button";
import { localeFromPath } from "@/content/locale";
import { workText } from "@/content/work";

export function PreviewNotice() {
  const pathname = usePathname();
  const text = workText[localeFromPath(pathname)];

  // Адмінка Keystatic займає весь екран
  if (pathname.startsWith("/keystatic")) return null;

  return (
    <aside className="border-b border-line bg-accent-soft px-6 py-3">
      <form action="/preview/end" method="post" className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-3">
        <p className="text-body text-ink">{text.preview}</p>
        <Button type="submit" variant="secondary">
          {text.exit}
        </Button>
      </form>
    </aside>
  );
}
