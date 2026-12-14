import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ThemeToggle } from "./ThemeToggle";

const meta = {
  title: "Components/ThemeToggle",
  component: ThemeToggle,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Кнопка перемикання світлої та темної теми. Змінює \`data-theme\` на \`<html>\` і запам'ятовує вибір. Без вибору сайт бере тему пристрою.

**Параметри.** \`label\`: назва для скрінрідера, за замовчуванням «Темна тема».

**Варіанти і стани.** Світла тема: значок місяця. Темна: значок сонця, \`aria-pressed\`. Hover: межа \`ink\`. Focus: контур \`selection\`.

**Токени.** \`ink\`, \`ink-muted\`, \`selection\`, \`rounded-control\`; відступ 8, розмір значка 24.

**Коли використовувати.** У шапці сайту, один раз. **Коли не використовувати.** Для інших увімкнути/вимкнути.

**Як брати в код.**
\`\`\`tsx
<ThemeToggle label="Dark theme" />
\`\`\`
`,
      },
    },
  },
  argTypes: { label: { control: "text" } },
  args: { label: "Темна тема" },
} satisfies Meta<typeof ThemeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
