"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { sendContact } from "@/app/actions/contact";
import { Button } from "@/components/Button";
import { TextField } from "@/components/TextField";
import { contactText } from "@/content/contact";
import type { Locale } from "@/content/locale";
import {
  contactFields,
  fieldId,
  honeypotName,
  initialContactState,
  readValues,
  validateContact,
  type ContactErrors,
} from "@/lib/contact";

export function ContactForm({ lang }: { lang: Locale }) {
  const text = contactText[lang];
  const [state, formAction, pending] = useActionState(sendContact, initialContactState);
  // Помилки з перевірки в браузері; null, коли актуальна відповідь сервера
  const [clientErrors, setClientErrors] = useState<ContactErrors | null>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const sendingRef = useRef(false);

  const errors = clientErrors ?? state.errors;
  const invalid = contactFields.filter((field) => errors[field]);

  useEffect(() => {
    sendingRef.current = false;
  }, [state]);

  // Після кожної невдалої спроби переносимо фокус на зведення
  useEffect(() => {
    summaryRef.current?.focus();
  }, [clientErrors, state]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (pending || sendingRef.current) {
      event.preventDefault();
      return;
    }
    const data = new FormData(event.currentTarget);
    if (!data.get(honeypotName)) {
      const found = validateContact(readValues(data), lang);
      if (Object.keys(found).length > 0) {
        event.preventDefault();
        setClientErrors(found);
        return;
      }
    }
    setClientErrors(null);
    sendingRef.current = true;
  };

  const success = state.status === "success";
  // Під час нової спроби старе повідомлення прибираємо, щоб наступне озвучилося знову
  const failed = state.status === "failed" && !pending && !clientErrors;

  return (
    <div className="flex flex-col">
      <div role="status">
        {success && <p className="text-lead text-ink">{text.success}</p>}
        {failed && (
          <p className="mb-6 rounded-card border-2 border-danger p-4 text-body text-danger">{text.failure}</p>
        )}
      </div>

      {!success && (
        <>
          {invalid.length > 0 && (
            <div
              ref={summaryRef}
              tabIndex={-1}
              aria-labelledby="contact-summary-title"
              role="group"
              className="mb-6 flex flex-col gap-2 rounded-card border-2 border-danger p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selection"
            >
              <h3 id="contact-summary-title" className="text-lead font-semibold text-danger">
                {text.summaryTitle}
              </h3>
              <ul className="flex flex-col gap-2">
                {invalid.map((field) => (
                  <li key={field}>
                    <a
                      href={`#${fieldId(field)}`}
                      className="text-body text-danger underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selection"
                      onClick={(event) => {
                        event.preventDefault();
                        document.getElementById(fieldId(field))?.focus();
                      }}
                    >
                      {errors[field]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <form action={formAction} onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
            <input type="hidden" name="lang" value={lang} />
            <div data-reveal="item">
              <TextField
                id={fieldId("name")}
                name="name"
                label={text.labels.name}
                autoComplete="name"
                errorPrefix={text.errorPrefix}
                error={errors.name}
                defaultValue={state.values.name}
              />
            </div>
            <div data-reveal="item">
              <TextField
                id={fieldId("email")}
                name="email"
                type="email"
                label={text.labels.email}
                autoComplete="email"
                errorPrefix={text.errorPrefix}
                error={errors.email}
                defaultValue={state.values.email}
              />
            </div>
            <div data-reveal="item">
              <TextField
                id={fieldId("message")}
                name="message"
                label={text.labels.message}
                multiline
                hint={text.messageHint}
                errorPrefix={text.errorPrefix}
                error={errors.message}
                defaultValue={state.values.message}
              />
            </div>

            {/* Пастка для ботів */}
            <div aria-hidden="true" className="sr-only">
              <label htmlFor="contact-extra">{text.honeypotLabel}</label>
              <input id="contact-extra" name={honeypotName} type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div data-reveal="item">
              <Button
                type="submit"
                size="lg"
                disabled={pending}
                disabledReason={text.pendingReason}
              >
                {pending ? text.pending : text.submit}
              </Button>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
