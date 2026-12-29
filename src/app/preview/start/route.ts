import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { repo } from "../../../../keystatic.config";

/** Вмикає превʼю чернеток. На живому сайті лише для того, хто увійшов в адмінку й має право запису. */
export async function GET(request: NextRequest) {
  const to = request.nextUrl.searchParams.get("to") ?? "/work";
  // Лише сторінки робіт цього сайту, щоб адресою не можна було відвести на чужий
  if (!/^\/work(\/[a-z0-9-]+)?$/.test(to)) return new Response("Невірна адреса", { status: 400 });

  if (process.env.NODE_ENV !== "development" && !(await canEdit())) {
    return new Response("Спершу увійдіть в адмінку /keystatic, потім відкрийте превʼю ще раз.", {
      status: 401,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }

  (await draftMode()).enable();
  redirect(to);
}

async function canEdit() {
  const token = (await cookies()).get("keystatic-gh-access-token")?.value;
  if (!token) return false;
  const response = await fetch(`https://api.github.com/repos/${repo}`, {
    headers: { authorization: `Bearer ${token}`, accept: "application/vnd.github+json" },
    cache: "no-store",
  });
  if (!response.ok) return false;
  return (await response.json()).permissions?.push === true;
}
