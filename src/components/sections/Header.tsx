"use client";

import { useState } from "react";
import { Button } from "../Button";
import { LanguageSwitch, type Locale } from "../LanguageSwitch";
import { Navigation } from "../Navigation";

const navItems = [
  { label: "ABOUT ME", href: "#about" },
  { label: "MY WORKS", href: "#works" },
];

const TELEGRAM_URL = "https://t.me/";

export default function Header() {
  const [locale, setLocale] = useState<Locale>("EN");

  return (
    <header id="header" className="flex flex-wrap items-center gap-4 px-6 py-6 sm:px-8">
      <span className="font-display text-body">Anastasi-Design</span>

      <div className="ml-auto flex flex-wrap items-center gap-6">
        <LanguageSwitch value={locale} onChange={setLocale} />
        <Navigation items={navItems} />
      </div>

      <Button
        variant="secondary"
        href={TELEGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        // рамка accent перебиває ховер secondary (межа темніє), тому ховер тут — заливка accent
        className="!border-8 !border-accent hover:bg-accent"
      >
        CONTACT ME
      </Button>
    </header>
  );
}
