"use client";

import { useSyncExternalStore } from "react";

export interface ThemeToggleProps {
  /** Назва кнопки для скрінрідера й підказки. */
  label?: string;
}

// Тема живе атрибутом data-theme на <html>: стежимо за ним
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const isDark = () => document.documentElement.dataset.theme === "dark";

/** Кнопка перемикання світлої та темної теми. Вибір запам'ятовується. */
export function ThemeToggle({ label = "Темна тема" }: ThemeToggleProps) {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);

  const toggle = () => {
    const theme = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  };

  return (
    <button
      type="button"
      aria-pressed={dark}
      aria-label={label}
      title={label}
      onClick={toggle}
      className="inline-flex cursor-pointer rounded-control border-2 border-ink-muted p-2 text-ink transition duration-200 hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selection"
    >
      <svg aria-hidden viewBox="0 0 24 24" className="size-6 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {dark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5" />
          </>
        ) : (
          <path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z" />
        )}
      </svg>
    </button>
  );
}
