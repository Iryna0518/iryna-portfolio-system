import Image from "next/image";
import { Button } from "@/components/Button";
import ring from "@/assets/hero-ring.png";

/** Рамка виділення «як у Figma»: рамка кольору selection і чотири ручки по кутах. */
function SelectionFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const handle =
    "absolute size-2 border-2 border-selection bg-surface -translate-x-1/2 -translate-y-1/2";
  return (
    <div className={`relative border-2 border-selection ${className}`}>
      {children}
      <i aria-hidden className={`${handle} left-0 top-0`} />
      <i aria-hidden className={`${handle} left-full top-0`} />
      <i aria-hidden className={`${handle} left-0 top-full`} />
      <i aria-hidden className={`${handle} left-full top-full`} />
    </div>
  );
}

/** Курсор у стилі багатокористувацького Figma: стрілка й плашка з іменем. */
function Cursor({ name, className = "" }: { name: string; className?: string }) {
  return (
    <div aria-hidden className={`absolute flex items-start ${className}`}>
      <svg width="22" height="24" viewBox="0 0 22 24" fill="none" className="shrink-0">
        <path
          d="M2 2L20 10.5L11.5 12.5L8 21.5L2 2Z"
          strokeWidth="1.5"
          strokeLinejoin="round"
          className="fill-accent stroke-surface"
        />
      </svg>
      <span className="mt-3 rounded-control bg-accent px-3 py-1 text-caption font-semibold text-surface">
        {name}
      </span>
    </div>
  );
}

const cardLabel = "font-mono text-caption text-ink-muted";

export function Hero() {
  return (
    <section className="px-6 pb-section pt-8">
      <div className="mx-auto grid max-w-content items-center gap-8 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-6">
          <p className="inline-flex items-center gap-2 rounded-control border border-line bg-surface px-4 py-2 text-body-sm font-medium">
            <span
              aria-hidden
              className="size-2 rounded-control border border-ink bg-accent-soft"
            />
            Відкрита до роботи · віддалено або part-time
          </p>

          <SelectionFrame className="px-4 py-2 transition duration-200 hover:-translate-y-0.5">
            <span className="font-heading text-lead text-accent">
              UI/UX-дизайнерка
            </span>
          </SelectionFrame>

          <h1 className="font-heading text-heading text-ink lg:text-display">
            Чисті інтерфейси, що вирішують проблеми користувача
          </h1>

          <p className="text-lead text-ink-muted">
            Проєктую акуратні інтерфейси на основі проблем користувачів, від
            дослідження до клікабельного прототипу, і збираю їх у Figma з
            компонентів та стилів.
          </p>

          <div className="flex flex-wrap gap-3">
            <Button size="lg" href="#works">
              Дивитися роботи
            </Button>
            <Button size="lg" variant="secondary" href="#contacts">
              Написати мені
            </Button>
          </div>
        </div>

        {/* Візуал: «канвас» із фрагментами дизайн-системи */}
        <div
          aria-hidden
          inert
          className="relative flex flex-col gap-6 overflow-hidden rounded-panel bg-accent-soft p-6 lg:aspect-panel lg:justify-between"
        >
          <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-3/4 -translate-x-1/2 -translate-y-1/2">
            <Image src={ring} alt="" fill sizes="33vw" className="object-contain" />
          </div>

          <span className="relative self-start rounded-control bg-surface px-4 py-2 text-caption font-semibold">
            Компоненти · Токени · Прототипи
          </span>

          <div className="relative flex items-start justify-between gap-4">
            <SelectionFrame>
              <Button size="lg" href="#works">
                Купити квиток
              </Button>
            </SelectionFrame>
            <div className="flex flex-col gap-3">
              <span className="rounded-control border border-line bg-surface px-4 py-2 font-mono text-caption text-ink-muted">
                Auto layout
              </span>
              <span className="rounded-control border border-line bg-surface px-4 py-2 font-mono text-caption text-ink-muted">
                Variants
              </span>
            </div>
          </div>

          <div className="relative grid grid-cols-2 items-start gap-4">
            <div className="flex flex-col gap-3 rounded-card bg-surface p-4">
              <p className={cardLabel}>Colors</p>
              <div className="flex flex-wrap gap-2">
                {["bg-ink", "bg-accent", "bg-accent-soft", "bg-line", "bg-surface"].map(
                  (color) => (
                    <span
                      key={color}
                      className={`size-6 rounded-control border border-line ${color}`}
                    />
                  ),
                )}
              </div>
            </div>
            <div className="flex -rotate-3 flex-col rounded-card bg-surface p-4">
              <p className={cardLabel}>Typography</p>
              <p className="font-heading text-display text-ink">Aa</p>
              <p className={cardLabel}>Geologica · Manrope</p>
            </div>
          </div>

          <div className="relative self-start">
            <Button variant="secondary" href="#process">
              Детальніше
            </Button>
          </div>

          <div className="relative grid grid-cols-2 items-start gap-4">
            <div className="flex flex-col gap-3 rounded-card bg-surface p-4">
              <p className={cardLabel}>Spacing</p>
              <div className="flex items-end gap-2">
                <span className="size-2 bg-accent" />
                <span className="size-4 bg-accent" />
                <span className="size-6 bg-accent" />
                <span className="size-8 bg-accent" />
              </div>
              <p className={cardLabel}>8 · 16 · 24 · 32</p>
            </div>
            <div className="flex flex-col gap-3 rounded-card border border-line bg-surface p-4">
              <p className="font-mono text-caption font-medium text-accent">03</p>
              <p className="text-lead font-semibold">Компоненти</p>
              <p className="text-body-sm text-ink-muted">Варіанти, стани, стилі</p>
            </div>
          </div>

          <Cursor name="Ірина" className="left-1/2 top-1/4" />
          <Cursor name="Dev" className="bottom-1/4 right-6" />
        </div>
      </div>
    </section>
  );
}
