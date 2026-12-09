import Image from "next/image";
import Link from "next/link";
import type { StaticImageData } from "next/image";

export interface WorkCardProps {
  /** Назва роботи. */
  title: string;
  /** Короткий опис: яку проблему користувача розв'язує робота. */
  description: string;
  /** Обкладинка: імпортована картинка з теки assets. */
  cover: StaticImageData;
  /** Опис обкладинки для скрінрідера. Якщо картинка суто декоративна, лиши порожнім. */
  coverAlt?: string;
  /** Куди веде картка (сторінка кейсу). */
  href: string;
}

/**
 * Клікабельна картка роботи: обкладинка, назва, короткий опис.
 * Деталі, токени й приклади дивись у документації.
 */
export function WorkCard({
  title,
  description,
  cover,
  coverAlt = "",
  href,
}: WorkCardProps) {
  return (
    <Link
      href={href}
      className={
        "group block overflow-hidden rounded-card border border-line bg-surface " +
        "transition duration-200 " +
        "hover:-translate-y-0.5 hover:border-ink-muted " +
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selection"
      }
    >
      <div className="relative aspect-cover w-full">
        <Image
          src={cover}
          alt={coverAlt}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col gap-3 p-6">
        <h3 className="font-heading text-lead font-medium text-ink transition duration-200 group-hover:text-accent">
          {title}
        </h3>
        <p className="text-body text-ink-muted">{description}</p>
      </div>
    </Link>
  );
}
