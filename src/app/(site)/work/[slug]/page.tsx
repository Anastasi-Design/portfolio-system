import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudy from "@/components/sections/CaseStudy";
import { pageMetadata } from "@/lib/metadata";
import { getAllWorkSlugs, getPublishedWork } from "@/lib/works";

/**
 * Тут і чернетки: їхня адреса збирається наперед як «не знайдено» і віддає справжній код 404.
 */
export async function generateStaticParams() {
  return (await getAllWorkSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const work = await getPublishedWork((await params).slug);
  if (!work) return { title: "Page not found — Anastasi-Design" };
  return pageMetadata({
    title: `${work.title} — Anastasi-Design`,
    description: work.summary,
    path: work.href,
    image: work.ogImage,
  });
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const work = await getPublishedWork((await params).slug);
  if (!work) notFound();

  return (
    // шапка й футер — у layout. Лінія accent під секцією відділяє її від футера, як на головній
    <div className="border-b-8 border-accent px-6 pt-8 pb-section md:px-8">
      <div className="mx-auto w-full max-w-page">
        <CaseStudy work={work} />
      </div>
    </div>
  );
}
