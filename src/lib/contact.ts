import { contactText } from "@/content/contact";
import type { Locale } from "@/content/locale";

export type ContactField = "name" | "email" | "message";
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export interface ContactState {
  status: "idle" | "error" | "success" | "failed";
  errors: ContactErrors;
  values: ContactValues;
}

export const contactFields: ContactField[] = ["name", "email", "message"];
export const fieldId = (field: ContactField) => `contact-${field}`;
/** Назва поля-пастки: нейтральна, щоб автозаповнення її не чіпало. */
export const honeypotName = "leave_blank";
export const MESSAGE_LIMIT = 1000;

export const initialContactState: ContactState = {
  status: "idle",
  errors: {},
  values: { name: "", email: "", message: "" },
};

export function readValues(data: FormData): ContactValues {
  // Браузер надсилає переноси рядків як CRLF: рахуємо їх за один символ
  const read = (field: ContactField) => String(data.get(field) ?? "").replace(/\r\n/g, "\n");
  return { name: read("name"), email: read("email"), message: read("message") };
}

/** Однакові перевірки в браузері й на сервері. Пробіли по краях не враховуються. */
export function validateContact(values: ContactValues, lang: Locale): ContactErrors {
  const { errors: text } = contactText[lang];
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();
  const errors: ContactErrors = {};

  if (!name) errors.name = text.nameEmpty;
  if (!email) errors.email = text.emailEmpty;
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = text.emailFormat;
  if (!message) errors.message = text.messageEmpty;
  else if (message.length > MESSAGE_LIMIT) errors.message = text.messageLong;

  return errors;
}
