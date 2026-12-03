import Image from "next/image";
import Header from "@/components/Header";
import { Button } from "@/components/Button";
import arrow from "@/assets/hero/arrow.svg";
import bgGrid from "@/assets/hero/bg-grid.jpg";
import catIllustration from "@/assets/hero/cat-illustration.png";

const TELEGRAM_URL = "https://t.me/";

export default function Home() {
  return (
    <div
      className="flex min-h-screen flex-col bg-repeat"
      style={{ backgroundImage: `url(${bgGrid.src})` }}
    >
      <Header />

      <section className="flex flex-1 flex-col items-center gap-8 px-6 pb-16 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex max-w-xl flex-col items-start gap-8">
          <h1 className="font-display text-display">
            I design mobile app interfaces, from initial user flows to
            screens ready for development.
          </h1>

          <p className="font-mono text-lead">
            For startups and products about books and studying
          </p>

          <Button
            variant="primary"
            size="lg"
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            CONTACT ME
          </Button>

          <a
            href="mailto:me@anastasi-design.gallery"
            className="font-display text-body underline hover:text-accent"
          >
            me@anastasi-design.gallery
          </a>
        </div>

        <div className="relative flex max-w-full flex-col items-center gap-4">
          <Image
            src={catIllustration}
            alt="Illustration of a sleeping cat curled up on a stack of books"
            className="aspect-illustration h-auto max-w-full"
            priority
          />

          <div className="ml-auto flex flex-col items-center gap-2 pr-4">
            <Image
              src={arrow}
              alt=""
              className="h-auto max-w-full -scale-x-100"
            />
            <p className="max-w-xs text-center font-mono text-caption">
              I also draw illustrations
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
