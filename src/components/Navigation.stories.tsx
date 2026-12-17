import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="flex flex-col gap-6">
        <Story />
        <p className="text-body text-ink-muted">
          Приклад контенту сторінки. Відкрите меню на вузькому екрані лягає
          поверх нього й не зсуває його вниз.
        </p>
        <p className="text-body text-ink-muted">
          Проєктую акуратні інтерфейси на основі проблем користувачів, від
          дослідження до клікабельного прототипу.
        </p>
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Навігація сайту: пункти меню (Головна, Процес, Про мене, Контакти). Від 1024 px це горизонтальний ряд, на вужчих екранах меню згортається в кнопку «Меню», а пункти відкритого меню не нижчі за 44 px.

**Параметри.**
- \`items\`: пункти меню, масив із \`label\` і \`href\`. За замовчуванням чотири пункти сайту.
- \`activeHref\`: \`href\` активного пункту. Порожній: активного пункту немає.
- \`label\`: назва навігації для скрінрідера, за замовчуванням «Основна навігація».

**Варіанти і стани пункту.**
- Default: текст \`ink\`, без підкреслення.
- Hover: текст стає \`accent\`.
- Focus: чіткий контур \`selection\` з відступом (контраст 3,42:1 на \`canvas\`, потрібно не менше 3:1). Видно, коли йдеш клавішею Tab.
- Активний: текст \`accent\` і підкреслення \`accent\`, а для скрінрідера \`aria-current="page"\`.
- Вузький екран: кнопка «Меню» (другорядна \`Button\`) з \`aria-expanded\`. Відкрите меню показується поверх контенту (контент не зсувається), закривається клавішею Escape, повторним натисканням кнопки або вибором пункту. Після Escape фокус повертається на кнопку.

**Токени.** Кольори \`ink\`, \`accent\`, \`selection\`, \`line\`, \`surface\`; радіус \`rounded-card\` (панель на вузькому екрані); шрифт \`font-sans\`, розмір \`text-body\`; відступи 8, 16 і 32 з системи (числа 2, 4, 8).

**Коли використовувати.** Одна навігація в шапці сайту. Активним став пункт сторінки, на якій людина зараз.

**Коли не використовувати.** Для посилань усередині тексту й кнопок дій: беріть звичайне посилання або \`Button\`.

**Як брати в код.**
\`\`\`tsx
import { Navigation } from "@/components/Navigation";

<Navigation activeHref="/about" />
\`\`\`

Вузький екран перевіряй через Viewport у тулбарі Storybook.
`,
      },
    },
  },
  argTypes: {
    activeHref: {
      control: "select",
      options: ["", "/", "/#process", "/about", "/contact"],
    },
    items: { control: false },
    label: { control: "text" },
  },
  args: {
    activeHref: "/",
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
