/** Тонка лінія-роздільник, яка малюється зліва направо всередині `Reveal`. Декоративна. */
export function Line() {
  return <span aria-hidden data-reveal="line" className="block w-full border-t border-ink-muted" />;
}
