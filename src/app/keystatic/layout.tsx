import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { showAdminUI } from "../../../keystatic.config";
import KeystaticApp from "./keystatic";

export const metadata: Metadata = {
  title: "Keystatic — Anastasi-Design",
  robots: { index: false },
};

/** Локальна адмінка на весь екран. Працює лише з `npm run dev`. */
export default function KeystaticLayout({ children }: { children: ReactNode }) {
  if (!showAdminUI) notFound();
  return (
    <>
      <KeystaticApp />
      {/* сторінка порожня, але без неї Next.js сварився б на пропущений сегмент */}
      {children}
    </>
  );
}
