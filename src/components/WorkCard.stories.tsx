import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/assets/work-cover-example.png";
import { WorkCard } from "./WorkCard";

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="grid grid-cols-1 md:grid-cols-3">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Клікабельна картка роботи в портфоліо: обкладинка, назва й короткий опис. Веде на сторінку кейсу.

**Параметри.**
- \`title\`: назва роботи.
- \`description\`: короткий опис, одне-два речення про проблему користувача.
- \`meta\`: роль і рік одним рядком (\`font-mono\`, \`text-caption\`).
- \`tags\`: короткі мітки проєкту в рамках \`line\` з радіусом \`rounded-control\`.
- \`cover\`: обкладинка. Картинку клади в теку \`src/assets\` і імпортуй у код, не бери з \`public\`.
- \`coverAlt\`: опис обкладинки для скрінрідера. Порожній, якщо картинка суто декоративна.
- \`href\`: куди веде картка.

**Варіанти і стани.** Варіантів немає, картка одна.
- Default: біла картка (\`surface\`) з тонкою рамкою \`line\`, обкладинка зверху.
- Hover: картка піднімається на 4 px, рамка стає виразнішою (\`ink-muted\`), назва змінює колір на \`accent\`.
- Active (натискання): картка повертається на місце, стискається до 98%, рамка \`accent\`.
- Переходи: 300 мс, натискання 150 мс; з «зменшити рух» без руху.
- Focus: те саме, що hover, плюс чіткий контур \`selection\` з відступом від картки (контраст 3,42:1 на \`canvas\`, потрібно не менше 3:1). Видно, коли йдеш клавішею Tab.

**Токени.** Кольори \`surface\`, \`line\`, \`ink\`, \`ink-muted\`, \`accent\`, \`selection\`; радіус \`rounded-card\`; пропорція обкладинки \`aspect-cover\`; шрифти \`font-heading\` (назва) і \`font-sans\` (опис); розміри тексту \`text-lead\` і \`text-body\`; відступи 12 (між назвою й описом) і 24 (всередині картки) з системи (числа 3 і 6).

**Коли використовувати.** У списку робіт на головній і в «Вибраних роботах». Картки в одному ряду мають однакові обкладинки (однакова пропорція).

**Коли не використовувати.** Для некликабельного блоку тексту: картка завжди посилання. Для головної роботи з великою обкладинкою беріть окремий варіант (пропорція \`aspect-cover-main\`), коли він з'явиться.

**Як брати в код.**
\`\`\`tsx
import cover from "@/assets/events-cover.png";
import { WorkCard } from "@/components/WorkCard";

<WorkCard
  title="Лендинг доставки квітів"
  description="Людина хоче замовити букет на конкретну дату, але важко зрозуміти ціну й терміни."
  cover={cover}
  coverAlt="Макет лендингу доставки квітів"
  href="/cases/flowers"
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    meta: { control: "text" },
    tags: { control: "object" },
    coverAlt: { control: "text" },
    href: { control: "text" },
    cover: { control: false },
  },
  args: {
    title: "Лендинг доставки квітів",
    description:
      "Людина хоче замовити букет на конкретну дату, але важко зрозуміти ціну й терміни доставки.",
    meta: "UI/UX-дизайнерка · 2026",
    tags: ["Вебсайт", "Лендинг"],
    cover,
    coverAlt: "Макет лендингу доставки квітів",
    href: "#",
  },
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
