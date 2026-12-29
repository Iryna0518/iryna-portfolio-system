import placeholder from "@/assets/work/placeholder.png";
import { WorkCard } from "@/components/WorkCard";
import type { Preview } from "@/lib/preview";
import { getCaseCards, workImage } from "@/lib/work";

/** Сітка карток кейсів. `exclude` прибирає поточний кейс в «Інших роботах». */
export async function WorkList({ exclude, preview }: { exclude?: string; preview: Preview | null }) {
  const cases = (await getCaseCards(preview)).filter((item) => item.slug !== exclude);

  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {await Promise.all(
        cases.map(async (item) => (
          <li key={item.slug} data-reveal="card">
            <WorkCard
              title={item.title}
              description={item.summary}
              meta={`${item.role} · ${item.year}`}
              tags={item.tags}
              cover={item.cover ? await workImage(item.cover, preview) : placeholder}
              coverAlt={item.coverAlt}
              href={`/work/${item.slug}`}
            />
          </li>
        )),
      )}
    </ul>
  );
}
