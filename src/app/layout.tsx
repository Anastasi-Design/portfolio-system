import type { Metadata } from "next";
import { jersey25, jetBrainsMono } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anastasi-Design — Product designer",
  description:
    "I design mobile app interfaces, from initial user flows to screens ready for development.",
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
