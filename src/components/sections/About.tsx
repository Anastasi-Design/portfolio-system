import Image from "next/image";
import photo from "@/assets/about/photo.jpg";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="flex flex-col-reverse gap-8 lg:flex-row lg:items-start lg:justify-between"
    >
      <div className="flex max-w-2xl flex-col gap-8">
        <h2 id="about-title" className="font-display text-display">
          About me
        </h2>

        <p className="font-mono text-small md:text-lead">
          I’ve never held any actual projects before, however i had a lot of
          practice on study-projects. I have experience of working in team and
          solo. I’ve been studying design for nearly 4 years now and i have a
          non-stopably growing portfolio.
        </p>
      </div>

      <Image
        src={photo}
        alt="Me standing on a rocky seashore, looking out at the sea"
        className="h-auto w-full max-w-xl border-3 border-line lg:w-5/12 lg:shrink-0"
        sizes="(min-width: 1024px) 42vw, (min-width: 768px) 576px, 100vw"
      />
    </section>
  );
}
