import { createReader, type Entry } from "@keystatic/core/reader";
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

/** Поля з адмінки → дані для сторінок. `loadImage` дістає картинку кейсу за назвою файлу. */
export async function toWork(
  slug: string,
  entry: Omit<Entry<(typeof config)["collections"]["work"]>, "content">,
  loadImage: (file: string) => Promise<StaticImageData>,
): Promise<Work> {
  return {
    slug,
    href: `/work/${slug}`,
    title: entry.title,
    role: entry.role,
    year: entry.year,
    order: entry.order,
    tags: [...entry.tags],
    summary: entry.summary,
    cover: await loadImage(entry.cover),
    coverAlt: entry.coverAlt,
    ogImage: entry.ogImage ? await loadImage(entry.ogImage) : null,
  };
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
      .map(({ slug, entry }) => toWork(slug, entry, (file) => importWorkImage(slug, file))),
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
