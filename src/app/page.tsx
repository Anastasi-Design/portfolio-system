import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Works from "@/components/sections/Works";
import About from "@/components/sections/About";
import Process from "@/components/sections/Process";
import Form from "@/components/sections/Form";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    // сітка на фоні — на body (src/app/layout.tsx).
    // overflow-clip: прозорий край збільшеного колажу у формі звисає нижче сітки й подовжував сторінку порожньою смугою
    <div
      className="flex flex-col gap-section overflow-clip pb-8"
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
          pb-section — той самий відступ до лінії, що й в інших секціях; від 1024 це ще й запас для колажу, який звисає нижче форми */}
      <div className="overflow-x-clip border-b-8 border-accent px-6 pb-section md:px-8">
        {/* від 1280 підпис стоїть збоку, а не під формою, тому колажу треба ще місця, щоб не зайти на лінію */}
        <div className="mx-auto w-full max-w-page xl:pb-section">
          <Form />
        </div>
      </div>

      <div className="px-6 md:px-8">
        <div className="mx-auto w-full max-w-page">
          <Footer />
        </div>
      </div>
    </div>
  );
}
