"use server";

import { Resend } from "resend";
import {
  honeypotName,
  initialContactState,
  readValues,
  validateContact,
  type ContactState,
  type ContactValues,
} from "@/lib/contact";

/** Без власного домену Resend доставляє лише на адресу, на яку зареєстровано акаунт. */
const TO = "iryna.shapochka.5@gmail.com";
const FROM = "Портфоліо <onboarding@resend.dev>";

/** Надсилає заявку листом. Будь-який збій дає false і запис у лог без ключа. */
async function deliver(values: ContactValues): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;

  try {
    if (!apiKey) throw new Error("не задано RESEND_API_KEY");

    const name = values.name.trim();
    const email = values.email.trim();
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: FROM,
      to: TO,
      replyTo: email,
      subject: `Заявка з сайту від ${name.replace(/\s+/g, " ")}`,
      text: `Ім'я: ${name}\nПошта: ${email}\n\nПовідомлення:\n${values.message.trim()}`,
    });
    if (error) throw new Error(`${error.name}: ${error.message}`);

    return true;
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    console.error(
      "Форма заявки: лист не надіслано.",
      apiKey ? reason.replaceAll(apiKey, "[ключ]").replaceAll(apiKey.trim(), "[ключ]") : reason,
    );
    return false;
  }
}

/** Перевіряє поля й пастку, потім надсилає лист через Resend. */
export async function sendContact(_previous: ContactState, data: FormData): Promise<ContactState> {
  const success: ContactState = { ...initialContactState, status: "success" };

  // Бот заповнив пастку: відповідаємо як на успіх і нічого не робимо
  if (String(data.get(honeypotName) ?? "") !== "") return success;

  const values = readValues(data);
  const errors = validateContact(values, data.get("lang") === "en" ? "en" : "uk");
  if (Object.keys(errors).length > 0) return { status: "error", errors, values };

  if (!(await deliver(values))) return { status: "failed", errors: {}, values };

  return success;
}
