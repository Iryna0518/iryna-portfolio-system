import { Reveal } from "@/components/motion/Reveal";
import { Intro } from "@/components/motion/Intro";
import { Words } from "@/components/motion/Words";
import type { Locale } from "@/content/locale";
import { workText } from "@/content/work";
import { getPreview, type Preview } from "@/lib/preview";
import { getCaseCards } from "@/lib/work";
import { WorkList } from "./WorkList";

/** Сторінка «Роботи»: опубліковані кейси в порядку з поля «Order». */
export async function WorkIndex({ lang }: { lang: Locale }) {
  return <Index lang={lang} preview={await getPreview()} />;
}

async function Index({ lang, preview }: { lang: Locale; preview: Preview | null }) {
  "use cache";
  const text = workText[lang];
  const count = (await getCaseCards(preview)).length;

  return (
    <main>
      <Intro>
        <section aria-labelledby="work-title" className="px-6 py-section">
          <div className="mx-auto flex max-w-content flex-col gap-8">
            <h1 data-intro="title" id="work-title" className="font-heading text-heading text-ink lg:text-display">
              <Words text={text.list} />
            </h1>
            <Reveal>
              {count ? <WorkList lang={lang} preview={preview} /> : <p className="text-body text-ink-muted">{text.empty}</p>}
            </Reveal>
          </div>
        </section>
      </Intro>
    </main>
  );
}
