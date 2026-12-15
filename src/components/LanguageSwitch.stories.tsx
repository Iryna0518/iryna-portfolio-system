import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { LanguageSwitch } from "./LanguageSwitch";

const meta = {
  title: "Components/LanguageSwitch",
  component: LanguageSwitch,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Перемикач мови сайту: UA веде на \`/\`, EN на \`/en\`, а на інших сторінках на їхні версії через \`paths\`.

**Параметри.** \`lang\`: поточна мова, \`uk\` або \`en\`. \`paths\`: адреси цієї самої сторінки в обох мовах, за замовчуванням \`/\` і \`/en\`.

**Варіанти і стани.** Активна мова: заливка \`ink\`, текст \`canvas\`, \`aria-current\`. Неактивна: \`ink-muted\`, hover \`ink\`. Focus: контур \`selection\`.

**Токени.** \`ink\`, \`ink-muted\`, \`canvas\`, \`line\`, \`selection\`, \`rounded-control\`, \`font-mono\`, \`text-caption\`; відступи 8 і 12.

**Коли використовувати.** У шапці сайту. **Коли не використовувати.** Для інших перемикань усередині сторінки.

**Як брати в код.**
\`\`\`tsx
<LanguageSwitch lang="uk" />
<LanguageSwitch lang="uk" paths={{ uk: "/about", en: "/en/about" }} />
\`\`\`
`,
      },
    },
  },
  argTypes: { lang: { control: "inline-radio", options: ["uk", "en"] } },
  args: { lang: "uk" },
} satisfies Meta<typeof LanguageSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
