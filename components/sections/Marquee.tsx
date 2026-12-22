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

function Row({ words, variant }: { words: string[]; variant: "solid" | "mixed" }) {
  const sequence = [...words, ...words, ...words, ...words];

  return (
    <div className={`marquee__row${variant === "mixed" ? " marquee__row--rev" : ""}`}>
      {sequence.map((word, index) => {
        const style =
          variant === "mixed"
            ? index % 3 === 1
              ? "marquee__word marquee__word--outline"
              : index % 5 === 2
                ? "marquee__word marquee__word--teal"
                : "marquee__word"
            : index % 4 === 2
              ? "marquee__word marquee__word--outline"
              : "marquee__word";

        return (
          <span key={`${word}-${index}`} className={style}>
            {word}
            <span className="marquee__dot" aria-hidden="true" />
          </span>
        );
      })}
    </div>
  );
}

export function Marquee() {
  return (
    <section className="marquee" aria-label="What I work with">
      <Row words={rowOne} variant="solid" />
      <Row words={rowTwo} variant="mixed" />
    </section>
  );
}
