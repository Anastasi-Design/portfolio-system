import type { Metadata } from "next";
import SiteLayout from "./(site)/layout";
import NotFoundMessage from "./(site)/not-found";

export const metadata: Metadata = {
  title: "Page not found — Anastasi-Design",
};

/** Адреса, якої немає на сайті: той самий текст, але шапку й футер треба додати самим. */
export default function NotFound() {
  return (
    <SiteLayout>
      <NotFoundMessage />
    </SiteLayout>
  );
}
