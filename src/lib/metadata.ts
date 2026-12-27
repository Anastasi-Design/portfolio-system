import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import defaultImage from "@/assets/og/default.jpg";

export const SITE_URL = "https://anastasi-design.gallery";
export const SITE_NAME = "Anastasi-Design";

interface PageMetadata {
  /** Назва вкладки; вона ж — назва посилання в месенджері. */
  title: string;
  description: string;
  /** Адреса сторінки від кореня сайту, наприклад `/about`. */
  path: string;
  /** Картинка для шерингу, 1200×630 (JPG або PNG). Якщо не передано — спільна для сайту. */
  image?: StaticImageData | null;
}

/** Метадані сторінки: заголовок вкладки, опис і те, що видно, коли ділишся посиланням. */
export function pageMetadata({ title, description, path, image: ownImage }: PageMetadata): Metadata {
  const image = ownImage ?? defaultImage;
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
      images: [{ url: image.src, width: image.width, height: image.height, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
