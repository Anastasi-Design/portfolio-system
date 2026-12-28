import { ContactForm } from "../ContactForm";
import { sendContactForm } from "@/app/actions";

export default function ContactFormSection() {
  return (
    // форма та сама, що на головній (компонент ContactForm); xl:pb-section — запас під колаж, коли підпис стоїть збоку
    <section
      id="contact-form"
      aria-labelledby="contact-form-title"
      className="flex flex-col items-center gap-8 text-center xl:pb-section"
    >
      <h2 data-reveal="title" id="contact-form-title" className="relative z-10 mb-8 font-display text-display">
        Tell me about your project
      </h2>
      <ContactForm action={sendContactForm} />
    </section>
  );
}
