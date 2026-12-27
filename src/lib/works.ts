import { createReader } from "@keystatic/core/reader";
import type { StaticImageData } from "next/image";
import { cacheLife } from "next/cache";
import config from "../../keystatic.config";

/** Кейс без тексту — для карток, каруселі й метаданих. */
export interface Work {
  slug: string;
  /** Адреса сторінки кейсу. */
  href: string;
  title: string;
  role: string;
  year: number;
  order: number;
  tags: string[];
  summary: string;
  cover: StaticImageData;
  coverAlt: string;
  ogImage: StaticImageData | null;
}

const reader = createReader(process.cwd(), config);

/** Картинка кейсу з `src/assets/works/<slug>/`; `file` — назва файлу, як її зберігає Keystatic. */
export async function importWorkImage(slug: string, file: string): Promise<StaticImageData> {
  const imported = await import(`../assets/works/${slug}/${file}`);
  return imported.default;
}

/** Адреси всіх кейсів разом із чернетками. */
export async function getAllWorkSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("max");
  return reader.collections.work.list();
}

/** Опубліковані кейси за полем «Порядок». Чернеток тут немає. */
export async function getPublishedWorks(): Promise<Work[]> {
  "use cache";
  cacheLife("max");
  const entries = await reader.collections.work.all();
  const works = await Promise.all(
    entries
      .filter(({ entry }) => !entry.draft)
      .map(async ({ slug, entry }) => ({
        slug,
        href: `/work/${slug}`,
        title: entry.title,
        role: entry.role,
        year: entry.year,
        order: entry.order,
        tags: [...entry.tags],
        summary: entry.summary,
        cover: await importWorkImage(slug, entry.cover),
        coverAlt: entry.coverAlt,
        ogImage: entry.ogImage ? await importWorkImage(slug, entry.ogImage) : null,
      })),
  );
  return works.sort((a, b) => a.order - b.order);
}

/** Опублікований кейс або `undefined`, якщо такого немає чи це чернетка. */
export async function getPublishedWork(slug: string): Promise<Work | undefined> {
  return (await getPublishedWorks()).find((work) => work.slug === slug);
}

/** Текст кейсу (дерево Markdoc). */
export async function getWorkContent(slug: string) {
  const entry = await reader.collections.work.readOrThrow(slug);
  return (await entry.content()).node;
}
