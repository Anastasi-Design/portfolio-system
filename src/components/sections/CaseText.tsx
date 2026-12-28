import Markdoc, { type Config, type Node, Tag } from "@markdoc/markdoc";
import Image, { type StaticImageData } from "next/image";
import { cacheLife } from "next/cache";
import React, { type ReactNode } from "react";
import { getWorkContent, importWorkImage } from "@/lib/works";

type Children = { children?: ReactNode };

/** Як виглядають елементи тексту кейсу: заголовки, абзаци, списки, посилання. */
const components = {
  // h1 на сторінці один — назва кейсу, тому «Heading 1» з адмінки теж стає h2
  Heading: ({ level, children }: Children & { level: number }) =>
    level <= 2 ? (
      <h2 data-reveal="title" className="font-display text-caption">{children}</h2>
    ) : (
      <h3 data-reveal="title" className="font-display text-lead">{children}</h3>
    ),
  Paragraph: ({ children }: Children) => <p data-reveal="text">{children}</p>,
  Item: ({ children }: Children) => <li data-reveal="item">{children}</li>,
  List: ({ ordered, children }: Children & { ordered: boolean }) =>
    ordered ? (
      <ol className="flex list-decimal flex-col gap-2 pl-8">{children}</ol>
    ) : (
      <ul className="flex list-disc flex-col gap-2 pl-8">{children}</ul>
    ),
  Link: ({ href, children }: Children & { href: string }) => (
    <a
      href={href}
      className="rounded-control underline hover:text-accent focus:not-focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      {children}
    </a>
  ),
};

const config: Config = {
  nodes: {
    heading: { render: "Heading", attributes: { level: { type: Number } } },
    // картинка в тексті — теж абзац; виносимо її з <p>, щоб вона з'являлась як фото, а не як текст
    paragraph: {
      transform: (node, config) => {
        const children = node.transformChildren(config);
        const [only] = children;
        const isPicture = children.length === 1 && Tag.isTag(only) && only.name === "Picture";
        return isPicture ? only : new Tag("Paragraph", {}, children);
      },
    },
    list: { render: "List", attributes: { ordered: { type: Boolean } } },
    item: { render: "Item" },
    link: { render: "Link", attributes: { href: { type: String } } },
    // картинки додаються окремо: їхні файли треба спершу імпортувати
    image: {
      attributes: { src: { type: String }, alt: { type: String } },
      transform: (node) =>
        new Tag("Picture", { src: node.attributes.src, alt: node.attributes.alt ?? "" }),
    },
  },
};

interface CaseTextBodyProps {
  content: Node;
  loadImage: (file: string) => Promise<StaticImageData>;
}

/** Текст кейсу, який уже прочитали. Напряму — лише для превʼю, сторінки беруть CaseText. */
export async function CaseTextBody({ content, loadImage }: CaseTextBodyProps) {
  const files = [...content.walk()]
    .filter((node) => node.type === "image")
    .map((node) => String(node.attributes.src));
  const images = new Map(
    await Promise.all(files.map(async (file) => [file, await loadImage(file)] as const)),
  );

  const Picture = ({ src, alt }: { src: string; alt: string }) => {
    const image = images.get(src);
    return image ? (
      // span, а не div: картинка може стояти й посеред абзацу
      <span data-reveal="photo" className="block">
        <Image
          src={image}
          alt={alt}
          className="h-auto w-full border-3 border-ink"
          sizes="(min-width: 896px) 896px, 100vw"
        />
      </span>
    ) : null;
  };

  return (
    <div className="flex max-w-4xl flex-col gap-6 font-mono text-small md:text-body">
      {Markdoc.renderers.react(Markdoc.transform(content.children, config), React, {
        components: { ...components, Picture },
      })}
    </div>
  );
}

/** Текст опублікованого кейсу з адмінки (поле «Текст кейсу»). */
export default async function CaseText({ slug }: { slug: string }) {
  "use cache";
  cacheLife("max");
  const content = await getWorkContent(slug);
  return CaseTextBody({ content, loadImage: (file) => importWorkImage(slug, file) });
}
