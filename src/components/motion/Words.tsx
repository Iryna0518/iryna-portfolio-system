/** Заголовок, порізаний на слова, щоб `Intro` показував їх по черзі. Текст для читачів екрана не змінюється. */
export function Words({ text }: { text: string }) {
  return text.split(" ").map((word, index) => (
    <span key={`${index}-${word}`}>
      {index > 0 && " "}
      <span data-intro-word className="inline-block">
        {word}
      </span>
    </span>
  ));
}
