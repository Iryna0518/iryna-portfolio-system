"use client";

import { useRef, type ReactNode } from "react";
import { gsap, motionQueries, resetMotion, useGSAP } from "@/lib/gsap";

/** Роль елемента на першому екрані: визначає, коли й як він зʼявляється. */
export type IntroRole = "label" | "title" | "text" | "actions" | "media";

/** Старт кожної ролі в секундах. Разом із тривалостями весь вихід вкладається в 1,5 с. */
const start: Record<IntroRole, number> = { label: 0, title: 0.15, text: 0.5, actions: 0.7, media: 0.7 };

/**
 * Поява першого екрана. Елементи всередині позначаються `data-intro="роль"`,
 * заголовок ріжеться на слова компонентом `Words`. До старту анімації їх ховає CSS
 * (`globals.css`), тому екран не блимає.
 */
export function Intro({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Після повернення на сторінку починаємо з чистого стану, як уперше
      root.current?.querySelectorAll("[data-intro]").forEach(resetMotion);
      const media = gsap.matchMedia();
      media.add(motionQueries, (context) => {
        // «Зменшити рух»: лишається тільки плавне проявлення, без зсувів і масштабу
        const calm = Boolean(context.conditions?.calm);
        const items = gsap.utils.toArray<HTMLElement>("[data-intro]", root.current);
        // Скрипт запізнився, і CSS уже показав контент: не ховаємо його вдруге
        if (!items.length || getComputedStyle(items[0]).opacity === "1") return;

        // Вимикаємо запасний показ із CSS: далі видимістю керує GSAP
        gsap.set(items, { animation: "none" });
        const timeline = gsap.timeline({ defaults: { duration: 0.5, ease: "power2.out" } });

        for (const item of items) {
          const role = item.dataset.intro as IntroRole;
          // Початковий стан ставимо одразу, до першого кадру, інакше слова й фото можуть блимнути
          if (role === "title") {
            const words = item.querySelectorAll("[data-intro-word]");
            gsap.set(words, { opacity: 0, y: calm ? 0 : 24 });
            gsap.set(item, { opacity: 1 });
            timeline.to(words, { opacity: 1, y: 0, stagger: { amount: 0.45 }, clearProps: "transform" }, start.title);
          } else if (role === "media" && !calm) {
            gsap.set(item, { opacity: 1, clipPath: "inset(0% 0% 100% 0%)" });
            timeline.to(
              item,
              { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power2.inOut", clearProps: "clipPath" },
              start.media,
            );
          } else {
            gsap.set(item, { opacity: 0, y: calm ? 0 : 16 });
            timeline.to(item, { opacity: 1, y: 0, clearProps: "transform" }, start[role]);
          }
        }
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="contents">
      {children}
    </div>
  );
}
