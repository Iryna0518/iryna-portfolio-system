import { Words } from "@/components/motion/Words";
import Markdoc, { type Node, type RenderableTreeNode } from "@markdoc/markdoc";
import Image from "next/image";
import { createElement, type ReactNode } from "react";
import type { Preview } from "@/lib/preview";
import { workImage } from "@/lib/work";

const heading = "pt-4 font-heading text-ink";

const classes: Record<string, string> = {
  h1: `${heading} text-heading`,
  h2: `${heading} text-heading`,
  h3: `${heading} text-lead font-medium`,
  h4: `${heading} text-body font-medium`,
  h5: `${heading} text-body font-medium`,
  h6: `${heading} text-body font-medium`,
  p: "text-body text-ink-muted",
  ul: "flex list-disc flex-col gap-2 pl-6 text-body text-ink-muted",
  ol: "flex list-decimal flex-col gap-2 pl-6 text-body text-ink-muted",
  strong: "font-bold text-ink",
  a: "text-ink underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-selection",
  blockquote: "border-l-2 border-accent pl-4",
  pre: "overflow-x-auto rounded-card border border-line bg-surface p-4 font-mono text-body-sm text-ink",
  code: "font-mono",
  hr: "border-line",
};

async function render(node: RenderableTreeNode, key: number, preview: Preview | null): Promise<ReactNode> {
  if (!Markdoc.Tag.isTag(node)) return typeof node === "string" || typeof node === "number" ? node : null;

  const { name, attributes, children } = node;

  // h1 на сторінці один: це назва кейсу
  const tag = name === "h1" ? "h2" : name === "article" ? "div" : name;

  if (tag === "img") {
    // span, а не div: картинка стоїть усередині абзацу
    return (
      <span key={key} data-reveal="media" data-parallax="move" className="block">
        <Image
          src={await workImage(attributes.src, preview)}
          unoptimized={Boolean(preview?.ref)}
          alt={attributes.alt ?? ""}
          sizes="(min-width: 1024px) 66vw, 100vw"
          className="h-auto w-full rounded-card"
        />
      </span>
    );
  }

  const props: Record<string, unknown> = { key, className: classes[tag] };
  if (tag === "a") props.href = attributes.href;
  // Поява при скролі: заголовки по словах, лінія зліва направо, решта по черзі.
  // Абзац із картинкою не позначаємо: картинка зʼявляється сама
  const hasImage = children.some((child) => Markdoc.Tag.isTag(child) && child.name === "img");
  const plain = children.every((child) => typeof child === "string");
  if (tag === "hr") props["data-reveal"] = "line";
  else if (/^h[2-6]$/.test(tag)) props["data-reveal"] = plain ? "title" : "item";
  else if (["p", "li", "blockquote", "pre"].includes(tag) && !hasImage) props["data-reveal"] = "item";

  const nested =
    props["data-reveal"] === "title"
      ? [createElement(Words, { key: "words", text: children.join("") })]
      : await Promise.all(children.map((child, index) => render(child, index, preview)));
  return createElement(tag, props, ...(nested.length ? [nested] : []));
}

/** Текст кейсу з Keystatic, оформлений токенами. */
export async function CaseText({ node, preview }: { node: Node; preview: Preview | null }) {
  const tree = Markdoc.transform(node);
  const content = Markdoc.Tag.isTag(tree) ? tree.children : [];
  return <div className="flex flex-col gap-4">{await Promise.all(content.map((child, index) => render(child, index, preview)))}</div>;
}
