"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "../Button";
import { LanguageSwitch, type Locale } from "../LanguageSwitch";
import { Navigation } from "../Navigation";

const navItems = [
  { label: "ABOUT ME", href: "/about" },
  { label: "MY WORKS", href: "/work" },
  // до 1024 «CONTACT ME» — пункт меню-бургера; від 1024 — окрема кнопка праворуч
  { label: "CONTACT ME", href: "/contact", mobileOnly: true },
];

export default function Header() {
  const [locale, setLocale] = useState<Locale>("EN");
  // поточна сторінка: її пункт меню підкреслений і має aria-current
  // у next.config увімкнено trailingSlash, тож адреса приходить як «/about/» — прибираємо кінцеву риску
  const rawPathname = usePathname();
  const pathname =
    rawPathname.length > 1 ? rawPathname.replace(/\/+$/, "") : rawPathname;
  // сторінка кейсу (/work/…) належить до розділу «MY WORKS»
  const activeHref = pathname.startsWith("/work/") ? "/work" : pathname;
  const isContactPage = pathname === "/contact";

  return (
    <header id="header" className="flex flex-wrap items-center gap-4 px-6 py-6 md:px-8">
      <Link
        href="/"
        aria-current={pathname === "/" ? "page" : undefined}
        className="rounded-control font-display text-body hover:text-accent focus:not-focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        Anastasi-Design
      </Link>

      <div className="ml-auto flex flex-wrap items-center gap-6">
        <LanguageSwitch value={locale} onChange={setLocale} />
        <Navigation items={navItems} activeHref={activeHref} />
      </div>

      {/* від 1024; на сторінці /contact залита accent і має aria-current — так видно, що це поточна сторінка */}
      <div className="hidden lg:block">
        <Button
          variant="secondary"
          href="/contact"
          aria-current={isContactPage ? "page" : undefined}
          // рамка accent перебиває ховер secondary (межа темніє), тому ховер тут — заливка accent
          className={`!border-8 !border-accent hover:bg-accent ${isContactPage ? "!bg-accent" : ""}`}
        >
          CONTACT ME
        </Button>
      </div>
    </header>
  );
}
