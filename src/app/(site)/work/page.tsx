import { FirstScreen } from "@/components/animations/FirstScreen";
import WorkList from "@/components/sections/WorkList";
import { getPublishedWorks } from "@/lib/works";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "My works — Anastasi-Design",
  description:
    "UI/UX case studies by Anastasiia: mobile apps and websites, from the first research to final screens.",
  path: "/work",
});

export default async function WorkPage() {
  const works = await getPublishedWorks();

  return (
    // шапка й футер — у layout. Лінія accent під секцією відділяє її від футера, як на головній
    <div className="border-b-8 border-accent px-6 pt-8 pb-section md:px-8">
      <FirstScreen className="mx-auto w-full max-w-page">
        <WorkList works={works} />
      </FirstScreen>
    </div>
  );
}
