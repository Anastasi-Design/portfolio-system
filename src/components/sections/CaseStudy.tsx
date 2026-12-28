import Image from "next/image";
import type { ReactNode } from "react";
import type { Work } from "@/lib/works";
import { FirstScreen } from "../animations/FirstScreen";
import { Button } from "../Button";

/** `children` — текст кейсу. */
export default function CaseStudy({ work, children }: { work: Work; children: ReactNode }) {
  const facts = [
    { label: "Role", value: work.role },
    { label: "Year", value: work.year },
    { label: "Tags", value: work.tags.join(" · ") },
  ];

  return (
    // 375 і 768: назва, опис, факти, обкладинка, текст — одне під одним;
    // від 1024 — назва з фактами ліворуч, обкладинка праворуч, текст під ними
    <article id="case" aria-labelledby="case-title" className="flex flex-col gap-section">
      <FirstScreen className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex max-w-xl flex-col gap-8">
          <h1 data-intro="title" id="case-title" className="font-display text-display">
            {work.title}
          </h1>
          <p data-intro="text" className="font-mono text-small md:text-body">{work.summary}</p>
          <dl data-intro="text" className="flex flex-col gap-4 font-mono text-small">
            {facts.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-ink-muted">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Image
          data-intro="photo"
          src={work.cover}
          alt={work.coverAlt}
          className="h-auto w-full border-3 border-ink md:max-w-2xl lg:w-1/2 lg:shrink-0"
          sizes="(min-width: 1024px) 50vw, (min-width: 768px) 672px, 100vw"
          priority
        />
      </FirstScreen>

      {children}

      <div className="flex flex-col items-start gap-6 md:flex-row">
        <Button variant="primary" href="/contact">
          LET’S WORK TOGETHER!
        </Button>
        <Button variant="secondary" href="/work">
          ALL MY WORKS
        </Button>
      </div>
    </article>
  );
}
