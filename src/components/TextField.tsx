import { useId } from "react";
import type { InputHTMLAttributes } from "react";

export interface TextFieldProps {
  /** Мітка над полем, пов'язана з ним. */
  label: string;
  /** Назва значення у формі. */
  name: string;
  /** Власний id поля: на нього посилається зведення помилок. Без нього створюється автоматично. */
  id?: string;
  /** Тип однорядкового поля. */
  type?: InputHTMLAttributes<HTMLInputElement>["type"];
  /** Багаторядковий варіант (`textarea`). */
  multiline?: boolean;
  /** Підказка браузеру для автозаповнення. */
  autoComplete?: string;
  /** Підказка під полем. Поки є помилка, замість неї показується помилка. */
  hint?: string;
  /** Текст помилки. Вмикає стан «помилка». */
  error?: string;
  /** Прихований префікс перед помилкою для скрінрідера. */
  errorPrefix?: string;
  /** Початкове значення поля. */
  defaultValue?: string;
}

const control =
  "w-full border-2 bg-surface px-4 py-3 font-sans text-body text-ink transition duration-200 ease-out motion-reduce:transition-none " +
  "active:bg-canvas " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-selection";

/**
 * Поле форми з міткою, підказкою та станом «помилка», однорядкове або багаторядкове.
 * Деталі, токени й приклади дивись у документації.
 */
export function TextField({
  label,
  name,
  id,
  type = "text",
  multiline = false,
  autoComplete,
  hint,
  error,
  errorPrefix = "Помилка:",
  defaultValue,
}: TextFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const messageId = `${fieldId}-message`;
  const message = error || hint;

  const shared = {
    id: fieldId,
    name,
    autoComplete,
    defaultValue,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": message ? messageId : undefined,
  };
  const border = error
    ? "border-danger"
    : "border-ink-muted hover:border-ink focus-visible:border-accent active:border-accent";

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={fieldId} className="text-body-sm font-semibold text-ink">
        {label}
      </label>
      {multiline ? (
        <textarea {...shared} rows={6} className={`${control} ${border} resize-y rounded-card`} />
      ) : (
        <input {...shared} type={type} className={`${control} ${border} rounded-control`} />
      )}
      {message && (
        <p id={messageId} className={`text-body-sm ${error ? "text-danger" : "text-ink-muted"}`}>
          {error && <span className="sr-only">{errorPrefix} </span>}
          {message}
        </p>
      )}
    </div>
  );
}
