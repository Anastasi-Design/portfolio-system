import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Works from "@/components/sections/Works";
import About from "@/components/sections/About";
import Process from "@/components/sections/Process";
import bgGrid from "@/assets/hero/bg-grid.jpg";

export default function Home() {
  return (
    // сітка на фоні — одна на всю сторінку, тому йде суцільно й між секціями
    <div
      className="flex flex-col gap-section bg-repeat pb-8"
      style={{ backgroundImage: `url(${bgGrid.src})` }}
    >
      {/* перший екран; лінія знизу (як рамка CONTACT ME у шапці) відділяє його від наступної секції */}
      <div className="flex min-h-screen flex-col border-b-8 border-accent">
        <Header />
        <Hero />
      </div>

      {/* ширина контенту — max-w-page, відстань між секціями — gap-section.
          Під About така сама лінія на всю ширину, як під першим екраном; pb-section дає їй той самий відступ зверху, що й gap-section знизу */}
      <div className="border-b-8 border-accent px-6 pb-section md:px-8">
        <div className="mx-auto w-full max-w-page">
          <About />
        </div>
      </div>

      <div className="border-b-8 border-accent px-6 pb-section md:px-8">
        <div className="mx-auto w-full max-w-page">
          <Works />
        </div>
      </div>

      <div className="px-6 md:px-8">
        <div className="mx-auto w-full max-w-page">
          <Process />
        </div>
      </div>
    </div>
  );
}
