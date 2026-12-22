import { ContactForm } from "../ContactForm";
import { sendContactForm } from "@/app/actions";

export default function Form() {
  return (
    <section
      id="contact"
      aria-labelledby="form-title"
      className="flex flex-col items-center gap-8 text-center"
    >
      <h2 id="form-title" className="relative z-10 mb-8 font-display text-display">
        Let’s work together!
      </h2>

      {/* сама форма — компонент ContactForm, той самий, що на сторінці /contact; лист надсилає серверна дія sendContactForm */}
      <ContactForm action={sendContactForm} />
    </section>
  );
}
