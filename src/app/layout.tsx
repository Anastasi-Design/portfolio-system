import type { Metadata } from "next";
import { jersey25, jetBrainsMono } from "./fonts";
import "./globals.css";
import bgGrid from "@/assets/hero/bg-grid.jpg";
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import { HeaderHeight } from "./header-height";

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
        {/* шапка і футер — спільні для всіх сторінок; сторінки їх не повторюють */}
        <Header />
        <HeaderHeight />

        <main>{children}</main>

        {/* pt-section — та сама відстань від останньої секції сторінки, що й між секціями (gap-section) */}
        <div className="px-6 pt-section pb-8 md:px-8">
          <div className="mx-auto w-full max-w-page">
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
