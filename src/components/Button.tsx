"use client";

import Link from "next/link";
import { useId } from "react";
import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "md" | "lg";

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "disabled"> {
  /** `primary`: на кольорі accent. `secondary`: без заливки, з межею. */
  variant?: ButtonVariant;
  /** `md`: звичайний. `lg`: великий, для головного заклику. */
  size?: ButtonSize;
  /** Вимкнена кнопка лишається в порядку табуляції (aria-disabled), але нічого не робить. */
  disabled?: boolean;
  /** Пояснення під вимкненою кнопкою, чому вона недоступна. Зв'язане через aria-describedby. */
  disabledReason?: string;
  /** Якщо задано, кнопка стає посиланням з тим самим виглядом. Адреса файлу (`/x.pdf`) дає звичайне посилання. */
  href?: string;
  /** Текст кнопки. */
  children: ReactNode;
}

const base =
  "inline-flex items-center justify-center whitespace-nowrap rounded-control font-sans text-body font-semibold " +
  "transition duration-200 ease-out active:duration-150 motion-reduce:transition-none " +
  // Рух лише коли він дозволений у системі: наведення й фокус піднімають, натискання вдавлює
  "motion-safe:not-aria-disabled:hover:-translate-y-0.5 motion-safe:not-aria-disabled:focus-visible:-translate-y-0.5 " +
  "motion-safe:not-aria-disabled:active:translate-y-0 motion-safe:not-aria-disabled:active:scale-97 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selection " +
  "aria-disabled:cursor-not-allowed aria-disabled:opacity-35";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-surface not-aria-disabled:hover:opacity-85 not-aria-disabled:focus-visible:opacity-85 " +
    "not-aria-disabled:active:opacity-75",
  secondary:
    "border-2 border-ink-muted text-ink not-aria-disabled:hover:border-ink not-aria-disabled:focus-visible:border-ink " +
    "not-aria-disabled:active:bg-accent-soft",
};

const sizes: Record<ButtonSize, string> = {
  md: "px-6 py-3",
  lg: "px-8 py-4",
};

/**
 * Кнопка дії або посилання. Основний елемент закликів («Дивитися роботи»,
 * «Написати мені»). Деталі, токени й приклади дивись у документації.
 */
export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  disabledReason,
  href,
  children,
  type = "button",
  onClick,
  ...rest
}: ButtonProps) {
  const reasonId = useId();
  const className = `${base} ${variants[variant]} ${sizes[size]}`;
  const showReason = disabled && Boolean(disabledReason);
  const describedBy = showReason ? reasonId : undefined;

  // Вимкнена кнопка лишається у фокусі, тому клік гасимо вручну
  const handleClick = (event: MouseEvent<HTMLElement>) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event as MouseEvent<HTMLButtonElement>);
  };

  // Файл (наприклад PDF) це не сторінка: звичайне посилання, без попереднього завантаження Next.js
  const Anchor = href && /\.[a-z0-9]+$/i.test(href) ? "a" : Link;

  const control = href ? (
    <Anchor
      href={href}
      className={className}
      aria-disabled={disabled || undefined}
      aria-describedby={describedBy}
      onClick={handleClick}
    >
      {children}
    </Anchor>
  ) : (
    <button
      {...rest}
      type={type}
      className={className}
      aria-disabled={disabled || undefined}
      aria-describedby={describedBy}
      onClick={handleClick}
    >
      {children}
    </button>
  );

  // Обгортка залежить від наявності пояснення, а не від стану: інакше кнопка
  // створюється заново під час вимкнення й губить фокус
  if (!disabledReason) return control;

  return (
    <span className="inline-flex flex-col items-start gap-2">
      {control}
      {showReason && (
        <span id={reasonId} className="text-caption text-ink-muted">
          {disabledReason}
        </span>
      )}
    </span>
  );
}
