import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { DragCanvas, DragItem } from "./DragCanvas";

type Args = { first: string; second: string };

const chip = "rounded-control border border-line bg-surface px-4 py-2 text-caption text-ink";

const meta = {
  title: "Components/DragCanvas",
  tags: ["autodocs"],
  args: { first: "Потягни мене", second: "І мене" },
  parameters: {
    docs: {
      description: {
        component:
          "Декоративний «канвас» з елементами, які можна перетягувати мишкою (GSAP Draggable) у межах блоку. " +
          "Параметри: `DragCanvas` — `children` (один блок, що задає межі); `DragItem` — `children`, `className`. " +
          "Стани: спокій, наведення й перетягування (елемент трохи більший, курсор grab; без збільшення при «зменшити рух»). " +
          "На сенсорних екранах вимкнено. Токени: `surface`, `line`, `rounded-panel`. " +
          "Коли брати: лише для декору, без важливих дій усередині. " +
          "Код: `<DragCanvas><div><DragItem>…</DragItem></div></DragCanvas>`.",
      },
    },
  },
  render: ({ first, second }) => (
    <DragCanvas>
      <div aria-hidden className="flex flex-col items-start gap-6 rounded-panel bg-accent-soft p-8">
        <DragItem>
          <span className={chip}>{first}</span>
        </DragItem>
        <DragItem>
          <span className={chip}>{second}</span>
        </DragItem>
      </div>
    </DragCanvas>
  ),
} satisfies Meta<Args>;

export default meta;

export const Default: StoryObj<typeof meta> = {};
