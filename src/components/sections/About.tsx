import Image from "next/image";
import Link from "next/link";
import photo from "@/assets/about/photo.jpg";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="flex flex-col-reverse gap-8 lg:flex-row lg:items-start lg:justify-between"
    >
      <div className="flex max-w-2xl flex-col gap-8">
        <h2 data-reveal="title" id="about-title" className="font-display text-display">
          About me
        </h2>

        {/* коротка версія; повний текст — на сторінці /about */}
        <p data-reveal="text" className="font-mono text-small md:text-lead">
          I’ve been studying design for nearly 4 years and practising on study
          projects, in a team and solo. I want the things I draw to be not just
          pretty, but usable too.
        </p>

        <Link
          data-reveal="item"
          href="/about"
          className="self-start rounded-control font-display text-body underline hover:text-accent focus:not-focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          More about me
        </Link>
      </div>

      <div data-reveal="photo" className="w-full max-w-xl lg:w-5/12 lg:shrink-0">
        <Image
          src={photo}
          alt="Me standing on a rocky seashore, looking out at the sea"
          className="h-auto w-full border-3 border-ink"
          sizes="(min-width: 1024px) 42vw, (min-width: 768px) 576px, 100vw"
        />
      </div>
    </section>
  );
}
