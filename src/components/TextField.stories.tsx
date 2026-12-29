import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TextField } from "./TextField";

const meta = {
  title: "Components/TextField",
  component: TextField,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Що це.** Поле форми з міткою над ним. Використовується у формі заявки.

**Параметри.**
- \`label\`: мітка, пов'язана з полем.
- \`name\`: назва значення у формі.
- \`id\`: власний id для посилань зі зведення помилок. Без нього створюється автоматично.
- \`type\`: тип однорядкового поля, за замовчуванням \`text\`.
- \`multiline\`: багаторядкове поле.
- \`autoComplete\`: автозаповнення браузера (\`name\`, \`email\`).
- \`hint\`: підказка під полем.
- \`error\`: текст помилки.
- \`errorPrefix\`: прихований префікс помилки, за замовчуванням «Помилка:».
- \`defaultValue\`: початкове значення.

**Варіанти і стани.**
- Однорядковий і багаторядковий.
- Default: межа \`ink-muted\`.
- Hover: межа темнішає до \`ink\`.
- Focus: контур \`selection\` з відступом, межа \`accent\`.
- Active (натискання): фон \`canvas\`, межа \`accent\`. Переходи 200 мс.
- У стані помилки межа лишається \`danger\` при наведенні, фокусі й натисканні.
- Помилка: межа й текст \`danger\`, замість підказки текст помилки. Поле отримує \`aria-invalid\` і \`aria-describedby\`, а скрінрідер перед текстом читає «Помилка:».

**Токени.** Кольори \`surface\`, \`canvas\`, \`accent\`, \`ink\`, \`ink-muted\`, \`danger\`, \`selection\`; радіуси \`rounded-control\` (один рядок) і \`rounded-card\` (багаторядкове); розміри \`text-body\` і \`text-body-sm\`; відступи 8, 12, 16 (числа 2, 3, 4).

**Коли використовувати.** Для введення тексту у формах.

**Коли не використовувати.** Для вибору з готових варіантів (прапорці, списки).

**Як брати в код.**
\`\`\`tsx
import { TextField } from "@/components/TextField";

<TextField id="contact-email" name="email" type="email" autoComplete="email" label="Пошта" />
<TextField id="contact-message" name="message" label="Повідомлення" multiline hint="До 1000 символів" />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    type: { control: "select", options: ["text", "email"] },
    multiline: { control: "boolean" },
    label: { control: "text" },
    hint: { control: "text" },
    error: { control: "text" },
    autoComplete: { control: "text" },
    id: { control: "text" },
  },
  args: {
    label: "Повідомлення",
    name: "message",
    id: "demo-field",
    multiline: true,
    hint: "До 1000 символів",
    error: "",
  },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
