"use client";

import { useState } from "react";
import { Button } from "../Button";
import {
  BEHANCE_URL,
  CONTACT_EMAIL,
  CONTACT_MAILTO,
  LINKEDIN_URL,
} from "@/lib/contacts";

const channels = [
  { label: "LinkedIn", href: LINKEDIN_URL },
  { label: "Behance", href: BEHANCE_URL },
];

const linkClasses =
  "rounded-control underline hover:text-accent focus:not-focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

type CopyStatus = "idle" | "copied" | "failed";

function copyWithSelection(text: string) {
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.appendChild(field);
  field.select();
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }
  field.remove();
  return copied;
}

export default function ContactInfo() {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopyStatus("copied");
    } catch {
      // запасний спосіб, коли браузер не дає доступу до Clipboard API (вбудовані браузери, старі версії)
      setCopyStatus(copyWithSelection(CONTACT_EMAIL) ? "copied" : "failed");
    }
  }

  return (
    // на всіх ширинах — одна колонка: заголовок, пошта з кнопкою копіювання, інші канали
    <section
      id="contact-info"
      aria-labelledby="contact-info-title"
      className="flex flex-col items-start gap-8"
    >
      <h1 data-intro="title" id="contact-info-title" className="font-display text-display">
        Contact me
      </h1>

      <div className="flex flex-col items-start gap-4">
        <p data-intro="text" className="font-mono text-small md:text-body">
          The easiest way to reach me is e-mail:
        </p>
        {/* на 375 адреса довша за рядок: переноситься після «@» (wbr), break-words — запасний перенос, щоб не вийти за край */}
        <a
          data-intro="text"
          href={CONTACT_MAILTO}
          className={`break-words font-display text-body md:text-caption ${linkClasses}`}
        >
          {CONTACT_EMAIL.split("@")[0]}@<wbr />
          {CONTACT_EMAIL.split("@")[1]}
        </a>
        <div data-intro="action" className="flex flex-col items-start gap-2">
          <Button variant="secondary" onClick={copyEmail}>
            Copy e-mail
          </Button>
          {/* результат копіювання озвучує скрінрідер */}
          <p role="status" className="font-mono text-small">
            {copyStatus === "copied" ? "Copied! Paste it into your mail app." : null}
            {copyStatus === "failed"
              ? "Couldn’t copy. Please select the address above."
              : null}
          </p>
        </div>
      </div>

      <div data-intro="action" className="flex flex-col items-start gap-4">
        <p className="font-mono text-small md:text-body">You can also find me on:</p>
        <ul className="flex flex-col gap-4 md:flex-row md:gap-8">
          {channels.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`font-mono text-body ${linkClasses}`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
