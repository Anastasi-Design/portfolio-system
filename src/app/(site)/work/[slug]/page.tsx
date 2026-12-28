import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionLine } from "@/components/animations/SectionLine";
import CaseStudy from "@/components/sections/CaseStudy";
import OtherWorks from "@/components/sections/OtherWorks";
import CaseText, { CaseTextBody } from "@/components/sections/CaseText";
import { pageMetadata } from "@/lib/metadata";
import { getPreviewWork } from "@/lib/preview";
import { getAllWorkSlugs, getPublishedWork, getPublishedWorks } from "@/lib/works";

/**
 * Тут і чернетки: їхня адреса збирається наперед як «не знайдено» і віддає справжній код 404.
 */
export async function generateStaticParams() {
  return (await getAllWorkSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const work = (await draftMode()).isEnabled
    ? (await getPreviewWork(slug))?.work
    : await getPublishedWork(slug);
  if (!work) return { title: "Page not found — Anastasi-Design" };
  return pageMetadata({
    title: `${work.title} — Anastasi-Design`,
    description: work.summary,
    path: work.href,
    image: work.ogImage,
  });
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  // у превʼю — і чернетки, свіжі з GitHub; для всіх інших — лише опубліковане
  const { isEnabled } = await draftMode();
  const preview = isEnabled ? await getPreviewWork(slug) : undefined;
  const work = isEnabled ? preview?.work : await getPublishedWork(slug);
  if (!work) notFound();
  const otherWorks = (await getPublishedWorks()).filter((other) => other.slug !== slug);

  return (
    // шапка й футер — у layout. Лінія accent під секцією відділяє її від футера, як на головній
    <ScrollReveal>
      <div className="px-6 pt-8 pb-section md:px-8">
        <div className="mx-auto flex w-full max-w-page flex-col gap-section">
          <CaseStudy work={work}>
            {preview ? (
              <CaseTextBody content={preview.content} loadImage={preview.loadImage} />
            ) : (
              <CaseText slug={slug} />
            )}
          </CaseStudy>
          <OtherWorks works={otherWorks} />
        </div>
      </div>
      <SectionLine />
    </ScrollReveal>
  );
}
