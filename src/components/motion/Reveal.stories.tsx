import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Line } from "./Line";
import { Reveal } from "./Reveal";
import { Words } from "./Words";

type Args = { title: string; rows: number };

const meta = {
  title: "Components/Reveal",
  tags: ["autodocs"],
  args: { title: "Заголовок секції по словах", rows: 3 },
  parameters: {
    docs: {
      description: {
        component:
          "Поява при скролі (GSAP ScrollTrigger). Параметри: `children`; елементи позначаються `data-reveal` = " +
          "`title` | `line` | `item` | `media` | `card` (картки по черзі, з обкладинкою), картинки з рухом `data-parallax` = `move` | `inner`; " +
          "лінія — компонент `Line`. Стани: ще не зʼявився, поява (0,7–0,8 с, по черзі), зʼявився (назавжди); " +
          "при «зменшити рух» лише проявлення, без зсувів, масштабу й паралаксу. Токени: `ink-muted` (лінія). Коли брати: усе нижче першого екрана. " +
          "Код: `<Reveal><section>…</section></Reveal>`.",
      },
    },
  },
  render: ({ title, rows }) => (
    <Reveal key={title + rows}>
      <div className="flex flex-col gap-4 p-6">
        <Line />
        <h2 data-reveal="title" className="font-heading text-heading text-ink">
          <Words text={title} />
        </h2>
        {Array.from({ length: rows }, (_, i) => (
          <p key={i} data-reveal="item" className="rounded-card border border-line bg-surface p-6 text-body">
            Рядок {i + 1}
          </p>
        ))}
      </div>
    </Reveal>
  ),
} satisfies Meta<Args>;

export default meta;

export const Default: StoryObj<typeof meta> = {};
