import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionLine } from "@/components/animations/SectionLine";
import { FirstScreen } from "@/components/animations/FirstScreen";
import AboutMe from "@/components/sections/AboutMe";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About me — Anastasi-Design",
  description:
    "Anastasiia Liskova-Havrylenko, UI/UX designer of mobile app interfaces: study projects, teamwork and nearly 4 years of learning design.",
  path: "/about",
});

export default function AboutPage() {
  return (
    // шапка й футер — у layout. Лінія accent під секцією відділяє її від футера, як на головній
    <ScrollReveal>
      <div className="px-6 pt-8 pb-section md:px-8">
        <FirstScreen className="mx-auto w-full max-w-page">
          <AboutMe />
        </FirstScreen>
      </div>
      <SectionLine />
    </ScrollReveal>
  );
}
