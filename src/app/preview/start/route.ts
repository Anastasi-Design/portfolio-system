import { cookies, draftMode } from "next/headers";
import { canPreview, PREVIEW_BRANCH_COOKIE } from "@/lib/preview";

/** Кнопка превʼю в адмінці веде сюди: /preview/start?branch=main&to=/work/<slug> */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const branch = searchParams.get("branch");
  const to = searchParams.get("to");
  // лише сторінки кейсів: інакше посиланням можна було б відправити на чужий сайт
  if (!branch || !to || !/^\/work\/[a-z0-9-]+$/.test(to)) {
    return new Response("Невірне посилання на превʼю.", { status: 400 });
  }
  if (!(await canPreview())) {
    return new Response("Превʼю доступне лише з адмінки: спершу увійди на /keystatic.", {
      status: 401,
    });
  }
  (await draftMode()).enable();
  (await cookies()).set(PREVIEW_BRANCH_COOKIE, branch, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
  return new Response(null, { status: 307, headers: { Location: to } });
}
