"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Вид появи: `title` (по словах, разом із `Words`), `line`, `item`, `media`. */
export type RevealKind = "title" | "line" | "item" | "media";

/** Пауза між сусідніми елементами, що зʼявляються разом, і її межа. */
const STEP = 0.12;
const MAX_DELAY = 0.6;

const done = (el: HTMLElement) => el.setAttribute("data-reveal-done", "");

/** Ставить елемент у стан «ще не зʼявився». */
function hide(el: HTMLElement) {
  const kind = el.dataset.reveal as RevealKind;
  gsap.set(el, { animation: "none" });
  if (kind === "title") {
    gsap.set(el.querySelectorAll("[data-intro-word]"), { opacity: 0, y: 32 });
    gsap.set(el, { opacity: 1 });
  } else if (kind === "line") {
    gsap.set(el, { opacity: 1, scaleX: 0, transformOrigin: "left center" });
  } else if (kind === "media") {
    gsap.set(el, { opacity: 1, clipPath: "inset(0% 0% 100% 0%)" });
  } else {
    gsap.set(el, { opacity: 0, y: 48 });
  }
}

/** Одна поява: 0,7–0,8 с. */
function play(el: HTMLElement, delay: number) {
  const kind = el.dataset.reveal as RevealKind;
  done(el);
  if (kind === "title") {
    gsap.to(el.querySelectorAll("[data-intro-word]"), {
      opacity: 1, y: 0, delay, duration: 0.5, ease: "power3.out", stagger: { amount: 0.2 }, clearProps: "transform",
    });
  } else if (kind === "line") {
    gsap.to(el, { scaleX: 1, delay, duration: 0.8, ease: "power2.inOut", clearProps: "transform" });
  } else if (kind === "media") {
    gsap.to(el, { clipPath: "inset(0% 0% 0% 0%)", delay, duration: 0.8, ease: "power2.inOut", clearProps: "clipPath" });
  } else {
    gsap.to(el, { opacity: 1, y: 0, delay, duration: 0.7, ease: "power3.out", clearProps: "transform" });
  }
}

/** Легкий рух картинки за скролом. `move` зсуває її цілою, `inner` рухає всередині рамки. */
function parallax(el: HTMLElement) {
  const image = el.querySelector("img");
  if (!image) return;
  const inner = el.dataset.parallax === "inner";
  gsap.fromTo(
    image,
    inner ? { yPercent: -5, scale: 1.12 } : { y: 12 },
    {
      ...(inner ? { yPercent: 5, scale: 1.12 } : { y: -12 }),
      ease: "none",
      scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
    },
  );
}

/** Позиція скролу для появи: верх елемента на 88% екрана, але не далі кінця сторінки (інакше футер не зʼявиться). */
function startAt(el: Element) {
  const top = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.88;
  return Math.min(top, ScrollTrigger.maxScroll(window) - 2);
}

/**
 * Поява при скролі. Елементи всередині позначаються `data-reveal="вид"`, картинки
 * з рухом — `data-parallax`. Кожен елемент зʼявляється один раз.
 * До появи їх ховає CSS (`globals.css`).
 */
export function Reveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", (context) => {
        let items = gsap.utils.toArray<HTMLElement>("[data-reveal]:not([data-reveal-done])", root.current);
        // Скрипт запізнився, і CSS уже показав контент: не ховаємо його вдруге
        if (items.length && getComputedStyle(items[0]).opacity === "1") {
          items.forEach(done);
          items = [];
        }
        items.forEach(hide);

        // Наступний кадр: після переходу на сторінку прокрутка вже стоїть на місці
        const frame = requestAnimationFrame(() => {
          context.add(() => {
            if (items.length) {
              ScrollTrigger.batch(items, {
                start: (self) => startAt(self.trigger as Element),
                once: true,
                onEnter: (batch) =>
                  context.add(() => {
                    batch.forEach((el, index) => play(el as HTMLElement, Math.min(index * STEP, MAX_DELAY)));
                  }),
              });
            }
            gsap.utils.toArray<HTMLElement>("[data-parallax]", root.current).forEach(parallax);
          });
        });
        return () => cancelAnimationFrame(frame);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} data-reveal-root className="contents">
      {children}
    </div>
  );
}
