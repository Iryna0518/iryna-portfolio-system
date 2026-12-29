import placeholder from "@/assets/work/placeholder.png";
import { WorkCard } from "@/components/WorkCard";
import { getCaseCards, workImage } from "@/lib/work";

/** Сітка карток кейсів. `exclude` прибирає поточний кейс в «Інших роботах». */
export async function WorkList({ exclude }: { exclude?: string }) {
  const cases = (await getCaseCards()).filter((item) => item.slug !== exclude);

  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {await Promise.all(
        cases.map(async (item) => (
          <li key={item.slug}>
            <WorkCard
              title={item.title}
              description={item.summary}
              meta={`${item.role} · ${item.year}`}
              tags={item.tags}
              cover={item.cover ? await workImage(item.cover) : placeholder}
              coverAlt={item.coverAlt}
              href={`/work/${item.slug}`}
            />
          </li>
        )),
      )}
    </ul>
  );
}
