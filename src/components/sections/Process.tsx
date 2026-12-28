import Image, { type StaticImageData } from "next/image";
import userFlow from "@/assets/process/user-flow.png";
import userPersona from "@/assets/process/user-persona.png";
import competitors from "@/assets/process/competitors.png";

interface Step {
  image: StaticImageData;
  alt: string;
  /** на 1024+ фото зліва (у макеті — другий рядок), інакше справа */
  imageLeft?: boolean;
  /** ширина фото: вузькі довгі схеми — менші, персона — ширша */
  imageClassName: string;
  paragraphs: string[];
}

const steps: Step[] = [
  {
    image: userFlow,
    alt: "User flow diagram: screens and decisions from opening the app to the final action",
    imageClassName: "max-w-sm lg:w-1/4",
    paragraphs: [
      "I don’t just do a “pretty image”, I throughly think through every frame, trying to create best user interface, and user experience, so users won’t spend hour searching for one button only.",
      "I try to predict best user’s way, from opening the app to the final action, such as buying your product or ordering your service.",
    ],
  },
  {
    image: userPersona,
    alt: "User persona card: photo, personal details, biography, pains, needs and expectations",
    imageLeft: true,
    imageClassName: "max-w-md lg:w-1/3",
    paragraphs: [
      "I always do my best to do the product comfortable for usage, and in sake of doing so I work on user personas, so I can see what features will actually be useful, and which aren’t that needed.",
    ],
  },
  {
    image: competitors,
    alt: "Competitor analysis table comparing key features and problems of similar apps",
    imageClassName: "max-w-sm lg:w-1/4",
    paragraphs: [
      "Not only do I work on user personas and user flows, I also dig deeper into competitors, in order to find issues and overlooked problems I can solve in my design.",
    ],
  },
];

export default function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="flex flex-col gap-8"
    >
      <h2 data-reveal="title" id="process-title" className="max-w-md font-display text-display">
        How i work: from flow to screens
      </h2>

      {/* 375/768: фото зверху, текст під ним. 1024/1440: у ряд, шаховий порядок як у макеті */}
      {steps.map((step) => (
        <div
          key={step.alt}
          className={`flex flex-col gap-8 lg:items-center lg:justify-between ${step.imageLeft ? "lg:flex-row" : "lg:flex-row-reverse"}`}
        >
          <div data-reveal="photo" className={`w-full lg:shrink-0 ${step.imageClassName}`}>
            <Image
              src={step.image}
              alt={step.alt}
              className="h-auto w-full"
              sizes="(min-width: 1024px) 33vw, 448px"
            />
          </div>

          {/* абзаци йдуть один під одним без відступу, як у макеті */}
          <div className="flex max-w-2xl flex-col">
            {step.paragraphs.map((text) => (
              <p key={text} data-reveal="text" className="font-mono text-small md:text-lead">
                {text}
              </p>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
