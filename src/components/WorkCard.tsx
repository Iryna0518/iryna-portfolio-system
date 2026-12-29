import Image from "next/image";
import Link from "next/link";
import type { StaticImageData } from "next/image";

export interface WorkCardProps {
  /** Назва роботи. */
  title: string;
  /** Короткий опис: яку проблему користувача розв'язує робота. */
  description: string;
  /** Роль і рік одним рядком. */
  meta?: string;
  /** Короткі мітки проєкту. */
  tags?: string[];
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
  meta,
  tags,
  href,
}: WorkCardProps) {
  return (
    <Link
      href={href}
      className={
        "group block overflow-hidden rounded-card border border-line bg-surface " +
        "transition duration-300 ease-out active:duration-150 motion-reduce:transition-none " +
        "hover:border-ink-muted focus-visible:border-ink-muted active:border-accent " +
        "motion-safe:hover:-translate-y-1 motion-safe:focus-visible:-translate-y-1 " +
        "motion-safe:active:translate-y-0 motion-safe:active:scale-98 " +
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selection"
      }
    >
      <div data-reveal="media" data-parallax="inner" className="relative aspect-cover w-full overflow-hidden">
        <Image
          src={cover}
          unoptimized={cover.src.startsWith("https://")}
          alt={coverAlt}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col gap-3 p-6">
        <h3 className="font-heading text-lead font-medium text-ink transition duration-200 motion-reduce:transition-none group-hover:text-accent group-focus-visible:text-accent">
          {title}
        </h3>
        {meta && <p className="font-mono text-caption text-ink-muted">{meta}</p>}
        <p className="text-body text-ink-muted">{description}</p>
        {tags && tags.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li key={tag} className="rounded-control border border-line px-3 py-2 text-caption text-ink-muted">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Link>
  );
}
