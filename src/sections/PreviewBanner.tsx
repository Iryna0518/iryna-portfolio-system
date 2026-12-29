import { draftMode } from "next/headers";
import { PreviewNotice } from "./PreviewNotice";

/** Плашка режиму превʼю. Звичайні відвідувачі її не бачать. */
export async function PreviewBanner() {
  const { isEnabled } = await draftMode();
  return isEnabled ? <PreviewNotice /> : null;
}
