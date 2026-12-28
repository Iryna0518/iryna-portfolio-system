import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/content/locale";
import { paths } from "@/content/site";
import { workText } from "@/content/work";
import { getCase, workImage } from "@/lib/work";
import { CaseText } from "./CaseText";

/** Сторінка кейсу: тип, назва, короткий опис, обкладинка, текст. */
export async function WorkCase({ slug, lang }: { slug: string; lang: Locale }) {
  "use cache";
  const entry = await getCase(slug);
  if (!entry) return null;

  const text = workText[lang];
  const { node } = await entry.content();

  return (
    <article id="case" aria-labelledby="case-title" className="break-words px-6 py-section">
      <div className="mx-auto flex max-w-content flex-col gap-8">
        <header className="flex flex-col items-start gap-4">
          {entry.draft && <p className="font-mono text-caption text-danger">{text.draft}</p>}
          <p className="font-mono text-caption text-ink-muted">{text.types[entry.type]}</p>
          <h1 id="case-title" className="font-heading text-heading text-ink lg:text-display">
            {entry.title}
          </h1>
          <p className="text-lead text-ink-muted">{entry.summary}</p>
        </header>
        {entry.cover && (
          <Image
            src={await workImage(entry.cover)}
            alt=""
            preload
            sizes="100vw"
            className="h-auto w-full rounded-panel"
          />
        )}
        <CaseText node={node} />
        <Link
          href={paths.home[lang]}
          className="self-start py-1 text-body text-ink underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-selection"
        >
          {text.back}
        </Link>
      </div>
    </article>
  );
}
