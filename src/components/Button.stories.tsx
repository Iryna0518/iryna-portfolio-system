import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Кнопка дії або посилання. Основний елемент закликів на сайті: «Дивитися роботи», «Написати мені», «Купити квиток».

**Параметри.**
- \`variant\`: \`primary\` (за замовчуванням) або \`secondary\`.
- \`size\`: \`md\` (звичайний, за замовчуванням) або \`lg\` (великий).
- \`disabled\`: вимкнена, за замовчуванням \`false\`.
- \`disabledReason\`: пояснення під вимкненою кнопкою. Показується лише коли \`disabled\` увімкнено.
- \`href\`: якщо задано, замість \`<button>\` виходить посилання з тим самим виглядом. Адреса файлу (наприклад \`/portfolio.pdf\`) дає звичайне посилання без попереднього завантаження.
- \`children\`: текст кнопки.

**Варіанти і стани.**
- \`primary\`: заливка \`accent\`, текст \`surface\`. Контраст тексту 8,88:1.
- \`secondary\`: без заливки, межа \`ink-muted\` (контраст 5,04:1 на \`canvas\`, потрібно не менше 3:1), текст \`ink\`. 
- Hover (наведення): кнопка піднімається на 2 px. \`primary\` стає трохи прозорішою (контраст тексту лишається 6,17:1), у \`secondary\` межа темнішає до \`ink\`.
- Focus (клавіатура, Tab): той самий вигляд, що й hover, плюс контур \`selection\` з відступом (контраст 3,42:1 на \`canvas\`, потрібно не менше 3:1).
- Active (натискання): кнопка повертається на місце й трохи стискається (97%). \`primary\` прозоріша (75%), \`secondary\` отримує фон \`accent-soft\`.
- Переходи: 200 мс, натискання 150 мс. З увімкненим «зменшити рух» кнопка не рухається й не стискається, кольори переходять плавно.
- Disabled: напівпрозора, курсор «заборонено», на наведення, фокус і натискання виглядом не реагує, натискання нічого не робить. Кнопка **лишається у фокусі** (\`aria-disabled\`, а не атрибут \`disabled\`), а пояснення під нею зв'язане з нею через \`aria-describedby\`, тож скрінрідер його зачитує.

**Токени.** Кольори \`accent\`, \`accent-soft\`, \`surface\`, \`ink\`, \`ink-muted\`, \`selection\`; радіус \`rounded-control\`; шрифт \`font-sans\`, розмір тексту \`text-body\`, пояснення \`text-caption\`; відступи 12, 16, 24 і 32 з системи (числа 3, 4, 6, 8) і крок 8 між кнопкою та поясненням (число 2).

**Коли використовувати.** \`primary\` для головної дії в блоці (одна на блок), \`secondary\` для другорядної поруч. \`lg\` для заклику на першому екрані, \`md\` в решті місць. Для вимкненої кнопки завжди пиши \`disabledReason\`: людина має розуміти, що зробити, щоб кнопка запрацювала.

**Коли не використовувати.** Для навігації в тексті й меню беріть звичайне посилання. Не став поруч дві \`primary\`.

**Як брати в код.**
\`\`\`tsx
import { Button } from "@/components/Button";

<Button size="lg" href="/about">Більше про мене</Button>
<Button variant="secondary" size="lg" href="/contact">Написати мені</Button>
<Button disabled disabledReason="Заповніть форму, щоб продовжити">Надіслати</Button>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary"] },
    size: { control: "select", options: ["md", "lg"] },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
    children: { control: "text" },
  },
  args: {
    children: "Написати мені",
    variant: "primary",
    size: "md",
    disabled: false,
    disabledReason: "Заповніть форму, щоб продовжити",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
