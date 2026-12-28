import type { ReactNode } from "react";
import bgGrid from "@/assets/hero/bg-grid.jpg";
import { ScrollRefresh } from "@/components/animations/ScrollRefresh";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import PreviewBar from "@/components/sections/PreviewBar";
import { HeaderHeight } from "./header-height";
import "./page-transition.css";

/** Спільне для сторінок сайту. Адмінка (/keystatic) сюди не входить, тому шапки й футера не має. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    // сітка на фоні: суцільна між секціями і заповнює будь-яке місце нижче контенту
    <div
      className="flex min-h-screen flex-col bg-repeat"
      style={{ backgroundImage: `url(${bgGrid.src})` }}
    >
      {/* шапка і футер — спільні для всіх сторінок; сторінки їх не повторюють */}
      <Header />
      <HeaderHeight />
      <ScrollRefresh />

      <main>{children}</main>

      {/* pt-section — та сама відстань від останньої секції сторінки, що й між секціями (gap-section) */}
      <div className="px-6 pt-section pb-8 md:px-8">
        <ScrollReveal className="mx-auto w-full max-w-page">
          <Footer />
        </ScrollReveal>
      </div>

      <PreviewBar />
    </div>
  );
}
