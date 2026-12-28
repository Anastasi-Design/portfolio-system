import type { Work } from "@/lib/works";
import { Card } from "../Card";

/** «Інші роботи» внизу сторінки кейсу: решта опублікованих кейсів за полем «Порядок». */
export default function OtherWorks({ works }: { works: Work[] }) {
  if (works.length === 0) return null;

  return (
    // 375 і 768: кейси один під одним; від 1024 — по три в ряд
    <section
      id="other-works"
      aria-labelledby="other-works-title"
      className="flex flex-col gap-8"
    >
      <h2 data-reveal="title" id="other-works-title" className="font-display text-display">
        Other works
      </h2>

      <ul className="grid gap-8 md:max-w-xl lg:max-w-none lg:grid-cols-3">
        {works.map((work) => (
          <li key={work.slug} data-reveal="card" className="flex flex-col gap-4">
            <Card
              href={work.href}
              image={work.cover}
              alt={`${work.title}. ${work.coverAlt}`}
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 576px, 100vw"
            />
            <h3 className="font-display text-lead">{work.title}</h3>
          </li>
        ))}
      </ul>
    </section>
  );
}
