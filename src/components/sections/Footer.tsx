import Image from "next/image";
import catPhone from "@/assets/footer/cat-phone.png";
import { BEHANCE_URL, LINKEDIN_URL } from "@/lib/contacts";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-12">
      <circle cx="6" cy="5.5" r="2.2" />
      <rect x="3.9" y="9" width="4.2" height="11" />
      <path d="M10 9h4v1.6c.6-1 1.9-1.9 3.8-1.9 3.4 0 4.4 2.1 4.4 5.2V20h-4.2v-5.4c0-1.4-.3-2.6-1.8-2.6s-2 1.1-2 2.6V20H10z" />
    </svg>
  );
}

function BehanceIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-12">
      <path
        fillRule="evenodd"
        d="M1.5 6h5.6c2.2 0 3.6 1.1 3.6 2.9 0 1.1-.6 1.9-1.5 2.3 1.3.4 2 1.4 2 2.7 0 2.1-1.6 3.1-3.9 3.1H1.5zm2.7 2.1v2.5h2.4c.9 0 1.4-.4 1.4-1.2s-.5-1.3-1.4-1.3zm0 4.4v3h2.6c1 0 1.6-.5 1.6-1.5s-.6-1.5-1.6-1.5z"
      />
      <path
        fillRule="evenodd"
        d="M17.4 9.4c2.6 0 4.2 1.8 4.2 4.4v.7h-6.1c.1 1.3.9 2 2 2 .8 0 1.4-.3 1.7-.9h2.3c-.5 1.7-2 2.8-4 2.8-2.6 0-4.4-1.8-4.4-4.5s1.8-4.5 4.3-4.5zm-1.9 3.5h3.8c-.1-1.1-.8-1.7-1.9-1.7s-1.8.6-1.9 1.7z"
      />
      <rect x="14.8" y="6.6" width="5.2" height="1.5" />
    </svg>
  );
}

const profiles = [
  { label: "LinkedIn", href: LINKEDIN_URL, Icon: LinkedInIcon },
  { label: "Behance", href: BEHANCE_URL, Icon: BehanceIcon },
];

const pages = [
  { label: "About me", href: "/about" },
  { label: "Contact me", href: "/contact" },
];

export default function Footer() {
  return (
    // 375 і 768: текст, під ним ілюстрація; від 1024 — текст ліворуч, ілюстрація праворуч
    <footer
      id="footer"
      className="flex flex-col items-center gap-8 lg:flex-row lg:items-center lg:justify-between"
    >
      <div className="flex w-full flex-col items-start gap-8 lg:w-auto">
        <h2 data-reveal="title" className="max-w-sm font-display text-display">
          Thank you for your attention!
        </h2>

        <p data-reveal="text" className="font-mono text-body">Waiting for your text!</p>

        <div className="flex flex-col gap-6">
          <p data-reveal="text" className="font-mono text-body">You can find me on:</p>

          <ul className="flex flex-col gap-6">
            {profiles.map(({ label, href, Icon }) => (
              <li key={label} data-reveal="item">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-8 rounded-control font-mono text-body focus:not-focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  {/* іконка: квадрат accent, знак — surface, на ховер і фокус темніє до ink; контраст у спокої лише 2,5:1 — свідомий вибір, поруч є текстова назва */}
                  <span className="flex bg-accent p-3 text-surface transition-colors duration-200 group-hover:text-ink group-focus-visible:text-ink">
                    <Icon />
                  </span>
                  <span className="underline group-hover:bg-accent">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* сторінки сайту; поле натискання кожного посилання — висота рядка text-body, понад 24 px */}
        <nav aria-label="Сторінки сайту">
          <ul className="flex flex-col gap-4 md:flex-row md:gap-8">
            {pages.map(({ label, href }) => (
              <li key={href} data-reveal="item">
                <a
                  href={href}
                  className="rounded-control font-mono text-body underline hover:bg-accent focus:not-focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div data-reveal="photo" className="w-full max-w-2xl lg:w-1/2">
        <Image
          src={catPhone}
          alt="Illustration of a cat talking on a rotary phone"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="h-auto w-full"
        />
      </div>
    </footer>
  );
}
