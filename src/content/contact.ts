import type { Locale } from "./locale";

/** Усі тексти блоку «Контакти». Чернетки: заміни своїми. */
const uk = {
  title: "Напишіть мені",
  lead: "Шукаю позицію Junior UI/UX або стажування. Розкажіть про вакансію чи проєкт.",
  labels: { name: "Ім'я", email: "Пошта", message: "Повідомлення" },
  messageHint: "До 1000 символів",
  errorPrefix: "Помилка:",
  honeypotLabel: "Не заповнюйте це поле",
  submit: "Надіслати",
  pending: "Надсилаю…",
  pendingReason: "Зачекайте, форма надсилається.",
  success: "Дякую! Заявку отримано.",
  failure: "Заявка не надіслалась. Спробуйте ще раз або напишіть мені на iryna.shapochka.5@gmail.com.",
  summaryTitle: "Перевірте форму",
  errors: {
    nameEmpty: "Вкажіть ім'я.",
    emailEmpty: "Вкажіть пошту.",
    emailFormat: "Вкажіть пошту у форматі name@example.com.",
    messageEmpty: "Напишіть повідомлення.",
    messageLong: "Скоротіть повідомлення до 1000 символів.",
  },
};

const en: typeof uk = {
  title: "Write to me",
  lead: "I’m looking for a Junior UI/UX role or an internship. Tell me about the position or project.",
  labels: { name: "Name", email: "Email", message: "Message" },
  messageHint: "Up to 1000 characters",
  errorPrefix: "Error:",
  honeypotLabel: "Leave this field empty",
  submit: "Send",
  pending: "Sending…",
  pendingReason: "Please wait, the form is being sent.",
  success: "Thank you! Your message has been received.",
  failure: "Your message was not sent. Try again or email me at iryna.shapochka.5@gmail.com.",
  summaryTitle: "Check the form",
  errors: {
    nameEmpty: "Enter your name.",
    emailEmpty: "Enter your email.",
    emailFormat: "Enter an email like name@example.com.",
    messageEmpty: "Write a message.",
    messageLong: "Shorten the message to 1000 characters.",
  },
};

export const contactText: Record<Locale, typeof uk> = { uk, en };

/** Канали зв'язку. Показуються лише ті, де вже є посилання.
 *  LinkedIn і Behance поки заглушки (головні сторінки сервісів): заміни на свої профілі. */
export const contactChannels = [
  { label: "Telegram", href: "" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Behance", href: "https://www.behance.net/" },
];

/** Пошта для зв'язку. Показується у футері. */
export const contactEmail = "iryna.shapochka.5@gmail.com";

/** Тексти футера з контактами. */
export const footerText: Record<Locale, { title: string }> = {
  uk: { title: "Контакти" },
  en: { title: "Contact" },
};

/** PDF з портфоліо в public/. Поки заглушка: заміни файл на справжній. */
export const portfolioPdf = "/portfolio.pdf";

/** Тексти сторінки «Контакти». */
export const contactPageText: Record<
  Locale,
  { metaTitle: string; title: string; reply: string; copy: string; copied: string; pdf: string }
> = {
  uk: {
    metaTitle: "Контакти — UI/UX-дизайнерка",
    title: "Контакти",
    reply: "Відповідаю протягом 1–2 робочих днів.",
    copy: "Скопіювати пошту",
    copied: "Скопійовано",
    pdf: "Портфоліо (PDF)",
  },
  en: {
    metaTitle: "Contact — UI/UX designer",
    title: "Contact",
    reply: "I reply within 1–2 working days.",
    copy: "Copy email",
    copied: "Copied",
    pdf: "Portfolio (PDF)",
  },
};
