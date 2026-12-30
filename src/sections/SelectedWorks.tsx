import { Line } from "@/components/motion/Line";
import { Reveal } from "@/components/motion/Reveal";
import { Words } from "@/components/motion/Words";
import { homeText } from "@/content/home";
import type { Locale } from "@/content/locale";
import { getPreview, type Preview } from "@/lib/preview";
import { getCaseCards } from "@/lib/work";
import { WorkList } from "./WorkList";

/** Головна: картки опублікованих кейсів. Без кейсів секції немає. */
export async function SelectedWorks({ lang }: { lang: Locale }) {
  return <Cards lang={lang} preview={await getPreview()} />;
}

async function Cards({ lang, preview }: { lang: Locale; preview: Preview | null }) {
  "use cache";
  const cases = await getCaseCards(preview);
  if (!cases.length) return null;

  return (
    <Reveal>
      <section id="works" aria-labelledby="works-title" className="px-6 py-section">
        <div className="mx-auto flex max-w-content flex-col gap-8">
          <Line />
          <h2 data-reveal="title" id="works-title" className="font-heading text-heading text-ink">
            <Words text={homeText[lang].works.title} />
          </h2>
          <WorkList lang={lang} preview={preview} />
        </div>
      </section>
    </Reveal>
  );
}
