import { cookies, draftMode } from "next/headers";
import config, { repo } from "../../keystatic.config";

/** Звідки читати в превʼю: `token` і `ref` є, коли кейси беруться прямо з GitHub. */
export type Preview = { token?: string; ref?: string };

/**
 * `null` поза превʼю: тоді cookie не читаються, і сторінки лишаються статичними.
 * Викликати лише поза "use cache": всередині кешу cookie читати не можна.
 */
export async function getPreview(): Promise<Preview | null> {
  if (!(await draftMode()).isEnabled) return null;
  // Локально без GitHub-режиму збереження лежать у файлах проєкту
  if (config.storage.kind !== "github") return {};

  const token = (await cookies()).get("keystatic-gh-access-token")?.value;
  if (!token) return {};
  // Останній коміт main: так і тексти, і картинки свіжі, без кешу GitHub
  const response = await fetch(`https://api.github.com/repos/${repo}/commits/main`, {
    headers: { authorization: `Bearer ${token}`, accept: "application/vnd.github.sha" },
    cache: "no-store",
  });
  // Прострочений вхід: показуємо те, що є в останньому деплої
  return response.ok ? { token, ref: await response.text() } : {};
}
