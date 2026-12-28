import Image from "next/image";
import { Button } from "../Button";
import arrow from "@/assets/hero/arrow.svg";
import catIllustration from "@/assets/hero/cat-illustration.png";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "@/lib/contacts";

export default function Hero() {
  return (
    <section
      id="hero"
      className="flex flex-1 flex-col items-center gap-8 px-6 pb-8 md:px-8 lg:flex-row lg:items-center lg:justify-between"
    >
      <div className="flex max-w-xl flex-col items-start gap-8">
        <h1 data-intro="title" className="font-display text-display">
          I design mobile app interfaces, from initial user flows to
          screens ready for development.
        </h1>

        <p data-intro="text" className="font-mono text-lead">
          For startups and products about books and studying
        </p>

        {/* веде до форми заявки на цій самій сторінці */}
        <div data-intro="action">
          <Button
            variant="primary"
            size="lg"
            href="/#contact"
          >
            CONTACT ME
          </Button>
        </div>

        <a
          data-intro="action"
          href={CONTACT_MAILTO}
          className="font-display text-body underline hover:text-accent"
        >
          {CONTACT_EMAIL}
        </a>
      </div>

      {/* підпис розкривається разом з ілюстрацією */}
      <div data-intro="photo" className="relative flex max-w-full flex-col items-center gap-4 lg:mt-8">
        <Image
          src={catIllustration}
          alt="Illustration of a sleeping cat curled up on a stack of books"
          className="aspect-illustration h-auto max-w-full"
          priority
        />

        <div className="ml-auto flex items-baseline gap-2 pr-4">
          <Image
            src={arrow}
            alt=""
            className="h-auto max-w-full -scale-x-100"
          />
          <p className="max-w-xs text-left font-mono text-body">
            I also draw illustrations
          </p>
        </div>
      </div>
    </section>
  );
}
