import { FirstScreen } from "@/components/animations/FirstScreen";
import Hero from "@/components/sections/Hero";
import Works from "@/components/sections/Works";
import About from "@/components/sections/About";
import Process from "@/components/sections/Process";
import Form from "@/components/sections/Form";
import { pageMetadata } from "@/lib/metadata";
import { getPublishedWorks } from "@/lib/works";

export const metadata = pageMetadata({
  title: "Anastasi-Design — Product designer",
  description:
    "I design mobile app interfaces, from initial user flows to screens ready for development.",
  path: "/",
});

export default async function Home() {
  const works = await getPublishedWorks();

  return (
    // сітка на фоні — у (site)/layout.tsx.
    // overflow-clip: прозорий край збільшеного колажу у формі звисає нижче сітки й подовжував сторінку порожньою смугою
    // шапка й футер — у layout; відступ під футером (pb-8) теж там
    <div className="flex flex-col gap-section overflow-clip">
      {/* перший екран разом із шапкою з layout займає висоту екрана (min-h-first-screen);
          лінія знизу (як рамка CONTACT ME у шапці) відділяє його від наступної секції */}
      <FirstScreen className="flex min-h-first-screen flex-col border-b-8 border-accent">
        <Hero />
      </FirstScreen>

      {/* ширина контенту — max-w-page, відстань між секціями — gap-section.
          Під About така сама лінія на всю ширину, як під першим екраном; pb-section дає їй той самий відступ зверху, що й gap-section знизу */}
      <div className="border-b-8 border-accent px-6 pb-section md:px-8">
        <div className="mx-auto w-full max-w-page">
          <About />
        </div>
      </div>

      {/* без опублікованих кейсів секції немає */}
      {works.length > 0 && (
        <div className="border-b-8 border-accent px-6 pb-section md:px-8">
          <div className="mx-auto w-full max-w-page">
            <Works works={works} />
          </div>
        </div>
      )}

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
    </div>
  );
}
