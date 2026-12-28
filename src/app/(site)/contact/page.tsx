import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionLine } from "@/components/animations/SectionLine";
import { FirstScreen } from "@/components/animations/FirstScreen";
import ContactInfo from "@/components/sections/ContactInfo";
import ContactFormSection from "@/components/sections/ContactFormSection";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact — Anastasi-Design",
  description:
    "Write to Anastasiia: e-mail, LinkedIn, Behance or the project form. Replies in 2-3 days.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    // шапка й футер — у layout; відстань між секціями — gap-section, як на головній
    <div className="flex flex-col gap-section pt-8">
      <ScrollReveal>
        <div className="px-6 pb-section md:px-8">
          <FirstScreen className="mx-auto w-full max-w-page">
            <ContactInfo />
          </FirstScreen>
        </div>
        <SectionLine />
      </ScrollReveal>

      {/* overflow-x-clip: колаж за формою ширший за неї і на 768 виходив би за екран.
          pb-section — запас під колаж, що звисає нижче форми */}
      <ScrollReveal className="overflow-x-clip">
        <div className="px-6 pb-section md:px-8">
          <div className="mx-auto w-full max-w-page">
            <ContactFormSection />
          </div>
        </div>
        <SectionLine />
      </ScrollReveal>
    </div>
  );
}
