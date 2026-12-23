const rowOne = [
  "Computer Vision",
  "Deep Learning",
  "NLP",
  "Generative AI",
  "LLM Apps",
  "Data Pipelines",
];

const rowTwo = [
  "YOLO",
  "ByteTrack",
  "PyTorch",
  "TensorFlow",
  "Next.js",
  "FastAPI",
  "SQL Server",
];

/* The band carries two colours and nothing else: the action orange on the top
   row, the teal on the bottom row, every second word outlined so the band has
   rhythm instead of a solid wall of type. The dots take the row's colour. */
function Row({ words, tone }: { words: string[]; tone: "signal" | "teal" }) {
  const sequence = [...words, ...words, ...words, ...words];

  return (
    <div className={`marquee__row${tone === "teal" ? " marquee__row--rev" : ""}`}>
      {sequence.map((word, index) => {
        const outline = index % 2 === 1;
        const wordClass = outline
          ? "marquee__word marquee__word--outline"
          : tone === "teal"
            ? "marquee__word marquee__word--teal"
            : "marquee__word marquee__word--signal";

        return (
          <span key={`${word}-${index}`} className={wordClass}>
            {word}
            <span
              className={`marquee__dot${tone === "teal" ? " marquee__dot--teal" : ""}`}
              aria-hidden="true"
            />
          </span>
        );
      })}
    </div>
  );
}

export function Marquee() {
  return (
    <section className="marquee" aria-label="What I work with">
      <Row words={rowOne} tone="signal" />
      <Row words={rowTwo} tone="teal" />
    </section>
  );
}
