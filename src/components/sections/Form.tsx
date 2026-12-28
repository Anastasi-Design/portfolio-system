import Link from "next/link";
import { ContactForm } from "../ContactForm";
import { sendContactForm } from "@/app/actions";

export default function Form() {
  return (
    <section
      id="contact"
      aria-labelledby="form-title"
      className="flex flex-col items-center gap-8 text-center"
    >
      <h2 data-reveal="title" id="form-title" className="relative z-10 mb-8 font-display text-display">
        Let’s work together!
      </h2>

      {/* сама форма — компонент ContactForm, той самий, що на сторінці /contact; лист надсилає серверна дія sendContactForm */}
      <ContactForm action={sendContactForm} />

      {/* колаж форми звисає нижче неї (від 768 — трохи, від 1024 — більше), тож рядок відсунуто, щоб не лежав на папері;
          relative z-10 — щоб у будь-якому разі був над колажем */}
      <p data-reveal="text" className="relative z-10 font-mono text-small md:mt-8 md:text-body lg:mt-section">
        Prefer e-mail or LinkedIn?{" "}
        <Link
          href="/contact"
          className="rounded-control font-display underline hover:text-accent focus:not-focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          See all my contacts
        </Link>
      </p>
    </section>
  );
}
