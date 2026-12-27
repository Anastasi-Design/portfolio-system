import type { Metadata } from "next";
import { jersey25, jetBrainsMono } from "./fonts";
import "./globals.css";
import { SITE_URL } from "@/lib/metadata";

// заголовок, опис і назву для шерингу кожна сторінка задає сама через pageMetadata()
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

// шапка, футер і фон-сітка — у (site)/layout.tsx, щоб їх не було в адмінці /keystatic
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jersey25.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
