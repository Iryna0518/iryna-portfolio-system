"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "./Button";

export interface NavigationItem {
  label: string;
  href: string;
}

export const navigationItems: NavigationItem[] = [
  { label: "Головна", href: "/" },
  { label: "Роботи", href: "/#works" },
  { label: "Процес", href: "/#process" },
  { label: "Про мене", href: "/about" },
  { label: "Контакти", href: "/contact" },
];

export interface NavigationProps {
  /** Пункти меню. За замовчуванням: Головна, Роботи, Процес, Про мене, Контакти. */
  items?: NavigationItem[];
  /** `href` активного пункту. Порожній або відсутній: активного немає. */
  activeHref?: string;
  /** Назва навігації для скрінрідера. */
  label?: string;
  /** Текст кнопки, що відкриває меню на вузькому екрані. */
  menuLabel?: string;
  /** Текст кнопки, коли меню відкрите. */
  closeLabel?: string;
}

const itemBase =
  "block border-b-2 py-2 max-lg:py-3 font-sans text-body font-medium transition duration-200 " +
  "hover:text-accent " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selection";

const listBase = "flex flex-row gap-8";
const listNarrowClosed = "max-lg:hidden";
const listNarrowOpen =
  "max-lg:absolute max-lg:inset-x-0 max-lg:top-full max-lg:z-10 max-lg:mt-2 " +
  "max-lg:flex-col max-lg:gap-2 max-lg:rounded-card max-lg:border max-lg:border-line " +
  "max-lg:bg-surface max-lg:p-4";

/**
 * Навігація сайту: пункти меню. На широкому екрані горизонтальний ряд,
 * на вузькому згортається в кнопку «Меню». Деталі в документації.
 */
export function Navigation({
  items = navigationItems,
  activeHref,
  label = "Основна навігація",
  menuLabel = "Меню",
  closeLabel = "Закрити",
}: NavigationProps) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  const rootRef = useRef<HTMLElement>(null);

  // Escape закриває відкрите меню й повертає фокус на кнопку
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      rootRef.current?.querySelector("button")?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <nav ref={rootRef} aria-label={label} className="relative">
      <div className="lg:hidden">
        <Button
          variant="secondary"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? closeLabel : menuLabel}
        </Button>
      </div>
      <ul
        id={listId}
        className={`${listBase} ${open ? listNarrowOpen : listNarrowClosed}`}
      >
        {items.map((item) => {
          const active = item.href === activeHref;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`${itemBase} ${
                  active
                    ? "border-accent text-accent"
                    : "border-transparent text-ink"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
