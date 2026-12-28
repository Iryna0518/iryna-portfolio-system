import { WorkCard } from "@/components/WorkCard";
import { homeText } from "@/content/home";
import type { Locale } from "@/content/locale";
import placeholder from "@/assets/work/placeholder.png";
import { getCaseCards, workImage } from "@/lib/work";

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
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {await Promise.all(
            cases.map(async (item) => (
              <li key={item.slug}>
                <WorkCard
                  title={item.title}
                  description={item.summary}
                  cover={item.cover ? await workImage(item.cover) : placeholder}
                  href={`/work/${item.slug}`}
                />
              </li>
            )),
          )}
        </ul>
      </div>
    </section>
  );
}
