import type { Metadata } from "next";
import AboutMe from "@/components/sections/AboutMe";

export const metadata: Metadata = {
  title: "About me — Anastasi-Design",
  description:
    "Anastasiia Liskova-Havrylenko, UI/UX designer of mobile app interfaces: study projects, teamwork and nearly 4 years of learning design.",
};

export default function AboutPage() {
  return (
    // шапка й футер — у layout. Лінія accent під секцією відділяє її від футера, як на головній
    <div className="border-b-8 border-accent px-6 pt-8 pb-section md:px-8">
      <div className="mx-auto w-full max-w-page">
        <AboutMe />
      </div>
    </div>
  );
}
