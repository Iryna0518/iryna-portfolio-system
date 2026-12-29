import { homeText } from "@/content/home";
import type { Locale } from "@/content/locale";
import { getCaseCards } from "@/lib/work";
import { WorkList } from "./WorkList";

/** Головна: картки опублікованих кейсів. Без кейсів секції немає. */
export async function SelectedWorks({ lang }: { lang: Locale }) {
  "use cache";
  const cases = await getCaseCards();
  if (!cases.length) return null;

  return (
    <section id="works" aria-labelledby="works-title" className="px-6 py-section">
      <div className="mx-auto flex max-w-content flex-col gap-8">
        <h2 id="works-title" className="font-heading text-heading text-ink">
          {homeText[lang].works.title}
        </h2>
        <WorkList />
      </div>
    </section>
  );
}
