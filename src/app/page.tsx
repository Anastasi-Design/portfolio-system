import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Works from "@/components/sections/Works";
import About from "@/components/sections/About";
import Process from "@/components/sections/Process";
import Form from "@/components/sections/Form";
import bgGrid from "@/assets/hero/bg-grid.jpg";

export default function Home() {
  return (
    // сітка на фоні — одна на всю сторінку, тому йде суцільно й між секціями.
    // overflow-clip: прозорий край збільшеного колажу у формі звисає нижче сітки й подовжував сторінку порожньою смугою
    <div
      className="flex flex-col gap-section overflow-clip bg-repeat pb-8"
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

      <div className="border-b-8 border-accent px-6 pb-section md:px-8">
        <div className="mx-auto w-full max-w-page">
          <Process />
        </div>
      </div>

      {/* overflow-x-clip: колаж за формою ширший за неї і на 768 виходив би за екран; по вертикалі не обрізаємо.
          lg:pb-section — від 1024 колаж більший і звисає нижче форми; запас, щоб він не виходив за сітку на фоні */}
      <div className="overflow-x-clip px-6 md:px-8 lg:pb-section">
        <div className="mx-auto w-full max-w-page">
          <Form />
        </div>
      </div>
    </div>
  );
}
