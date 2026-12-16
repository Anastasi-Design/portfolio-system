import type { Metadata } from "next";
import { jersey25, jetBrainsMono } from "./fonts";
import "./globals.css";
import bgGrid from "@/assets/hero/bg-grid.jpg";

export const metadata: Metadata = {
  title: "Anastasi-Design — Product designer",
  description:
    "I design mobile app interfaces, from initial user flows to screens ready for development.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jersey25.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      {/* сітка на фоні всього body: суцільна між секціями і заповнює будь-яке місце нижче контенту */}
      <body
        className="min-h-full flex flex-col bg-repeat"
        style={{ backgroundImage: `url(${bgGrid.src})` }}
      >
        {children}
      </body>
    </html>
  );
}
