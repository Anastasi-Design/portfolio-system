import Image from "next/image";
import { Button } from "../Button";
import photo from "@/assets/about/photo.jpg";

export default function AboutMe() {
  return (
    // 375 і 768: заголовок, текст, фото з повним іменем, кнопка в самому кінці;
    // від 1024 — текст ліворуч, фото, ім'я й кнопка праворуч (як у макеті)
    <section
      id="about-me"
      aria-labelledby="about-me-title"
      className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between"
    >
      <div className="flex max-w-2xl flex-col gap-8">
        <h1 data-intro="title" id="about-me-title" className="max-w-xl font-display text-display">
          Hi! My name is Anastasiia and here’s some info about me:
        </h1>

        <div className="flex flex-col gap-4 font-mono text-small md:text-body">
          <p data-intro="text">
            I’ve never held any actual projects before, however I had a lot
            of <strong>practice on study-projects</strong>.
          </p>
          <p data-intro="text">
            I have experience of working in a <strong>team and solo</strong>.
          </p>
          <p data-intro="text">
            I’ve been studying design for nearly <strong>4 years</strong> now
            and I have a constantly growing portfolio.
          </p>
          <p data-intro="text">
            I chose design because I love knowing that the things I draw will
            be <strong>useful</strong> for people not just as something
            pretty, but as something <strong>usable</strong> too.
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center gap-8 lg:w-5/12 lg:shrink-0">
        <figure data-intro="photo" className="flex w-full max-w-xl flex-col items-center gap-6">
          <Image
            src={photo}
            alt="Anastasiia standing on a rocky seashore, looking out at the sea"
            className="h-auto w-full border-3 border-ink"
            sizes="(min-width: 1024px) 42vw, (min-width: 768px) 576px, 100vw"
            priority
          />
          <figcaption className="text-center font-mono text-small md:text-body">
            My full name is Anastasiia Liskova-Havrylenko
          </figcaption>
        </figure>

        {/* заклик наприкінці — веде на сторінку контактів */}
        <div data-intro="action">
          <Button variant="primary" href="/contact">
            LET’S WORK TOGETHER!
          </Button>
        </div>
      </div>
    </section>
  );
}
