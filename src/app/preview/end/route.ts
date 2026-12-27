import { cookies, draftMode } from "next/headers";
import { PREVIEW_BRANCH_COOKIE } from "@/lib/preview";

/** «Вийти з превʼю»: повертає на ту саму сторінку, але вже такою, якою її бачать усі. */
export async function POST(request: Request) {
  (await draftMode()).disable();
  (await cookies()).delete(PREVIEW_BRANCH_COOKIE);
  const referer = request.headers.get("referer");
  const path = referer ? new URL(referer).pathname : "/";
  return new Response(null, {
    status: 303,
    headers: { Location: path.startsWith("//") ? "/" : path },
  });
}
