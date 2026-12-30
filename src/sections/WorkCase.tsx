import { Line } from "@/components/motion/Line";
import { Reveal } from "@/components/motion/Reveal";
import { Intro } from "@/components/motion/Intro";
import { Words } from "@/components/motion/Words";
import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/content/locale";
import { workText } from "@/content/work";
import type { Preview } from "@/lib/preview";
import { paths } from "@/content/site";
import { caseFields, getCase, getCaseCards, workImage } from "@/lib/work";
import { CaseText } from "./CaseText";
import { WorkList } from "./WorkList";

/** Сторінка кейсу: тип, назва, короткий опис, обкладинка, текст. */
export async function WorkCase({ slug, lang, preview }: { slug: string; lang: Locale; preview: Preview | null }) {
  "use cache";
  const entry = await getCase(slug, preview);
  if (!entry) return null;

  const text = workText[lang];
  const fields = caseFields(entry, lang);
  const translated = lang === "en" ? await entry.contentEn() : null;
  const { node } = translated?.node.children.length ? translated : await entry.content();
  const hasOther = (await getCaseCards(preview)).some((item) => item.slug !== slug);

  return (
    <Reveal>
      <article id="case" aria-labelledby="case-title" className="break-words px-6 py-section">
        <div className="mx-auto flex max-w-content flex-col gap-8">
          <Intro>
            <header className="flex flex-col items-start gap-4">
              {entry.draft && <p className="font-mono text-caption text-danger">{text.draft}</p>}
              <p data-intro="label" className="font-mono text-caption text-ink-muted">{text.types[entry.type]}</p>
              <h1 data-intro="title" id="case-title" className="font-heading text-title text-ink md:text-heading lg:text-display">
                <Words text={fields.title} />
              </h1>
              <p data-intro="text" className="text-lead text-ink-muted">{fields.summary}</p>
              <p data-intro="text" className="font-mono text-caption text-ink-muted">
                {[fields.role, entry.year, ...fields.tags].join(" · ")}
              </p>
            </header>
            {entry.cover && (
              <div data-intro="media" data-parallax="move">
                <Image
                  src={await workImage(entry.cover, preview)}
                  unoptimized={Boolean(preview?.ref)}
                  alt={fields.coverAlt}
                  preload
                  sizes="100vw"
                  className="h-auto w-full rounded-panel"
                />
              </div>
            )}
          </Intro>
          <CaseText node={node} preview={preview} openLabel={text.openImage} />
          {hasOther && (
            <section aria-labelledby="other-title" className="flex flex-col gap-6 pt-8">
              <Line />
              <h2 data-reveal="title" id="other-title" className="font-heading text-subtitle text-ink md:text-heading">
                <Words text={text.other} />
              </h2>
              <WorkList lang={lang} exclude={slug} preview={preview} />
            </section>
          )}
          <Link
            href={paths.work[lang]}
            data-reveal="item"
            className="self-start py-1 text-body text-ink underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-selection"
          >
            {text.allWorks}
          </Link>
        </div>
      </article>
    </Reveal>
  );
}
