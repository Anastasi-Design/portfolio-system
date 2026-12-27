import { draftMode } from "next/headers";
import { Button } from "../Button";

/** Смуга внизу екрана, поки ввімкнено превʼю. Її бачить лише той, хто відкрив превʼю з адмінки. */
export default async function PreviewBar() {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;

  return (
    <aside
      lang="uk"
      aria-label="Режим превʼю"
      className="sticky bottom-0 z-10 flex flex-wrap items-center justify-between gap-4 border-t-3 border-accent bg-surface px-6 py-4 md:px-8"
    >
      <p className="font-mono text-small">
        Режим превʼю: чернетки бачиш лише ти.
      </p>
      <form action="/preview/end" method="post">
        <Button type="submit" variant="secondary">
          Вийти з превʼю
        </Button>
      </form>
    </aside>
  );
}
