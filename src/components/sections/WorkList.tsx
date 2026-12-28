import type { Work } from "@/lib/works";
import { Card } from "../Card";

export default function WorkList({ works }: { works: Work[] }) {
  return (
    // 375 і 768: кейси один під одним; від 1024 — по два в ряд
    <section
      id="work-list"
      aria-labelledby="work-list-title"
      className="flex flex-col gap-8"
    >
      <h1 data-intro="title" id="work-list-title" className="font-display text-display">
        My works
      </h1>

      <ul className="grid gap-8 md:max-w-xl lg:max-w-none lg:grid-cols-2">
        {works.map((work, index) => (
          // на першому екрані — верхній ряд (дві картки): виходять одна за одною після заголовка; решта — так само, коли ряд заходить на екран
          <li
            key={work.slug}
            data-intro={index < 2 ? "card" : undefined}
            data-reveal={index < 2 ? undefined : "card"}
            className="flex flex-col gap-4"
          >
            {/* назва кейсу на початку alt: це й назва посилання */}
            <Card
              href={work.href}
              image={work.cover}
              alt={`${work.title}. ${work.coverAlt}`}
              sizes="(min-width: 1024px) 50vw, (min-width: 768px) 576px, 100vw"
            />
            <h2 className="font-display text-lead">{work.title}</h2>
            <p className="font-mono text-small text-ink-muted">
              {work.role} · {work.year}
            </p>
            <p className="font-mono text-small">{work.summary}</p>
            <p className="font-mono text-small text-ink-muted">
              {work.tags.join(" · ")}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
