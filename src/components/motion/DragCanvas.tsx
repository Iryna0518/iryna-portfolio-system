"use client";

import { useRef, type ReactNode } from "react";
import { Draggable, gsap, useGSAP } from "@/lib/gsap";

/**
 * «Канвас», елементи якого можна перетягувати мишкою. Межі: перший дочірній блок.
 * Елементи позначаються `data-drag` (зручніше через `DragItem`).
 * Лише для миші й тачпада: на телефоні свайп по блоку має прокручувати сторінку.
 */
export function DragCanvas({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(
        { fine: "(pointer: fine)", motion: "(prefers-reduced-motion: no-preference)" },
        (context) => {
          const { fine, motion } = context.conditions as { fine: boolean; motion: boolean };
          const bounds = root.current?.firstElementChild;
          if (!fine || !bounds) return;

          const items = gsap.utils.toArray<HTMLElement>("[data-drag]", root.current);
          const lift = (target: Element, scale: number) => {
            if (motion) gsap.to(target, { scale, duration: 0.2 });
          };
          // Наведення збільшує так само, як натискання. Під час перетягування розмір не міняємо
          const enter = (event: Event) => lift(event.currentTarget as Element, 1.05);
          const leave = (event: Event) => {
            const item = event.currentTarget as Element;
            if (!Draggable.get(item)?.isPressed) lift(item, 1);
          };
          for (const item of items) {
            item.addEventListener("pointerenter", enter);
            item.addEventListener("pointerleave", leave);
          }
          Draggable.create(items, {
            type: "x,y",
            bounds,
            cursor: "grab",
            activeCursor: "grabbing",
            onPress() {
              lift(this.target, 1.05);
            },
            onRelease() {
              lift(this.target, this.target.matches(":hover") ? 1.05 : 1);
            },
          });

          // Після зміни ширини вікна розкладка інша: повертаємо все на місця
          const reset = () => gsap.set(items, { x: 0, y: 0 });
          window.addEventListener("resize", reset);
          return () => {
            window.removeEventListener("resize", reset);
            for (const item of items) {
              item.removeEventListener("pointerenter", enter);
              item.removeEventListener("pointerleave", leave);
            }
          };
        },
      );
    },
    { scope: root },
  );

  return (
    <div ref={root} className="contents">
      {children}
    </div>
  );
}

/** Один елемент, який можна взяти й перетягнути. Вміст декоративний (`inert`): кнопки всередині не клікаються. */
export function DragItem({ children, className = "relative" }: { children: ReactNode; className?: string }) {
  return (
    <div data-drag className={`select-none ${className}`}>
      <div inert className="flex flex-col">
        {children}
      </div>
    </div>
  );
}
