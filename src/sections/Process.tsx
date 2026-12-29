"use client";

import { Reveal } from "@/components/motion/Reveal";
import { Words } from "@/components/motion/Words";
import { useState } from "react";
import type { Locale } from "@/content/locale";
import { processText } from "@/content/process";

/** Конверт із кроком процесу: відкривається при наведенні, фокусі або натисканні. */
function Envelope({ number, name, text }: { number: string; name: string; text: string }) {
  const [open, setOpen] = useState(false);

  return (
    <button
      type="button"
      aria-expanded={open}
      onClick={() => setOpen((value) => !value)}
      className="group relative block aspect-cover w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-surface"
    >
      {/* Лист */}
      <span
        className={`absolute inset-x-3 bottom-0 flex h-2/3 flex-col gap-2 rounded-card bg-surface p-3 text-left transition duration-300 motion-reduce:-translate-y-3/5 motion-reduce:transition-opacity group-hover:-translate-y-3/5 group-focus-visible:-translate-y-3/5 motion-reduce:group-hover:opacity-100 motion-reduce:group-focus-visible:opacity-100 ${open ? "-translate-y-3/5" : "motion-reduce:opacity-0"}`}
      >
        <span className="font-mono text-caption text-accent">{number}</span>
        <span className="text-caption text-ink-muted">{text}</span>
      </span>

      {/* Передня частина конверта */}
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-2/3 w-full fill-canvas">
        <polygon points="0,0 50,55 100,0 100,100 0,100" />
      </svg>

      {/* Клапан закритого конверта */}
      <svg
        aria-hidden
        viewBox="0 0 100 55"
        preserveAspectRatio="none"
        className={`absolute inset-x-0 top-1/3 h-2/5 w-full fill-accent-soft transition duration-200 group-hover:opacity-0 group-focus-visible:opacity-0 ${open ? "opacity-0" : ""}`}
      >
        <polygon points="0,0 100,0 50,55" />
      </svg>

      <span className="absolute inset-x-0 bottom-3 font-heading text-body text-ink">{name}</span>
    </button>
  );
}

export function Process({ lang }: { lang: Locale }) {
  const text = processText[lang];

  return (
    <Reveal>
      <section id="process" aria-labelledby="process-title" className="px-6">
        <div className="mx-auto flex max-w-content flex-col gap-8 rounded-panel bg-accent px-6 py-8">
          <div className="flex flex-col items-center gap-3 text-center text-surface">
            <h2 data-reveal="title" id="process-title" className="font-heading text-heading">
              <Words text={text.title} />
            </h2>
            <p data-reveal="item" className="border border-surface px-3 py-2 text-body-sm">{text.hint}</p>
          </div>
          <ol className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {text.steps.map((step, index) => (
              <li key={step.name} data-reveal="item">
                <Envelope number={`0${index + 1}`} {...step} />
              </li>
            ))}
          </ol>
        </div>
      </section>
    </Reveal>
  );
}
