import { ViewTransition, type ReactNode } from "react";

/**
 * Плавне перетікання між сторінками при переході за посиланням. Обгортає вміст кожної `page.tsx`
 * (не layout: він не змінюється під час переходу). Інші оновлення на сторінці не анімує.
 */
export function PageFade({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}
