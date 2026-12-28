const tools = [
  "Figma",
  "FigJam",
  "Adobe Photoshop",
  "Adobe Illustrator",
  "Miro",
  "Notion",
  "Storybook",
  "Claude Code",
];

export default function Tools() {
  return (
    // 375: список в одну колонку; від 768 — у дві; від 1024 — заголовок ліворуч, список праворуч
    <section
      id="tools"
      aria-labelledby="tools-title"
      className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between"
    >
      <h2 data-reveal="title" id="tools-title" className="font-display text-display">
        Tools
      </h2>

      <ul className="grid gap-x-8 gap-y-4 md:grid-cols-2 lg:w-3/4 lg:shrink-0">
        {tools.map((tool) => (
          <li
            key={tool}
            data-reveal="item"
            className="border-b-3 border-line pb-4 font-mono text-small md:text-body"
          >
            {tool}
          </li>
        ))}
      </ul>
    </section>
  );
}
