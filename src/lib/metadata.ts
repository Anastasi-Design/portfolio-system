import type { Metadata } from "next";
import type { StaticImageData } from "next/image";

export const SITE_URL = "https://anastasi-design.gallery";
export const SITE_NAME = "Anastasi-Design";

interface PageMetadata {
  /** Назва вкладки; вона ж — назва посилання в месенджері. */
  title: string;
  description: string;
  /** Адреса сторінки від кореня сайту, наприклад `/about`. */
  path: string;
  /** Картинка для шерингу, 1200×630. */
  image?: StaticImageData | null;
}

/** Метадані сторінки: заголовок вкладки, опис і те, що видно, коли ділишся посиланням. */
export function pageMetadata({ title, description, path, image }: PageMetadata): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      ...(image && {
        images: [{ url: image.src, width: image.width, height: image.height, alt: title }],
      }),
    },
    twitter: { card: image ? "summary_large_image" : "summary", title, description },
  };
}
