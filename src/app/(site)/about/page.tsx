import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionLine } from "@/components/animations/SectionLine";
import { FirstScreen } from "@/components/animations/FirstScreen";
import AboutMe from "@/components/sections/AboutMe";
import Tools from "@/components/sections/Tools";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About me — Anastasi-Design",
  description:
    "Anastasiia Liskova-Havrylenko, UI/UX designer of mobile app interfaces: study projects, teamwork and nearly 4 years of learning design.",
  path: "/about",
});

export default function AboutPage() {
  return (
    // шапка й футер — у layout. Лінія accent під кожною секцією відділяє її від наступної й від футера, як на головній
    <div className="flex flex-col gap-section">
      <ScrollReveal>
        <div className="px-6 pt-8 pb-section md:px-8">
          <FirstScreen className="mx-auto w-full max-w-page">
            <AboutMe />
          </FirstScreen>
        </div>
        <SectionLine />
      </ScrollReveal>

      <ScrollReveal>
        <div className="px-6 pb-section md:px-8">
          <div className="mx-auto w-full max-w-page">
            <Tools />
          </div>
        </div>
        <SectionLine />
      </ScrollReveal>
    </div>
  );
}
