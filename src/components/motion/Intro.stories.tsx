import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "@/components/Button";
import { Intro } from "./Intro";
import { Words } from "./Words";

type Args = { label: string; title: string; text: string };

const meta = {
  title: "Components/Intro",
  tags: ["autodocs"],
  args: { label: "Мітка", title: "Заголовок зʼявляється по словах", text: "Далі текст, кнопка й фото." },
  parameters: {
    docs: {
      description: {
        component:
          "Поява першого екрана сторінки (GSAP): мітка, заголовок по словах, текст, кнопки, фото згори вниз, до 1,5 с. " +
          "Параметри: `children`; елементи позначаються `data-intro` = `label` | `title` | `text` | `actions` | `media`, " +
          "заголовок загортається в `Words`. Стани: анімація, «зменшити рух» (лише проявлення, без зсувів). " +
          "Токени власні не використовує. Коли брати: лише для першого екрана. " +
          "Код: `<Intro><section>…</section></Intro>`. Щоб повторити, перезавантажте історію.",
      },
    },
  },
  render: ({ label, title, text }) => (
    <Intro key={label + title + text}>
      <div className="flex flex-col items-start gap-4 p-6">
        <p data-intro="label" className="font-mono text-caption text-ink-muted">{label}</p>
        <h2 data-intro="title" className="font-heading text-heading text-ink">
          <Words text={title} />
        </h2>
        <p data-intro="text" className="text-lead text-ink-muted">{text}</p>
        <div data-intro="actions">
          <Button>Кнопка</Button>
        </div>
        <div data-intro="media" className="aspect-cover w-full rounded-panel bg-accent-soft" />
      </div>
    </Intro>
  ),
} satisfies Meta<Args>;

export default meta;

export const Default: StoryObj<typeof meta> = {};
