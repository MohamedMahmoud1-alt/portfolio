import { Reveal } from "@/components/ui/Reveal";

/* Builder x Engineer. Four systems he has actually built, each with the number
   his own project data records for it; nothing here is claimed that has no
   artefact behind it, and every link is one of his public ones. */
const cards = [
  {
    n: "01",
    label: "NAJA",
    tone: "43 212 196",
    title: "Real-time detection",
    body: "Pool footage turned into a per-swimmer picture: YOLO detection, tracking re-tuned for the scene, and a temporal state machine that measures how long someone has been under.",
    metric: "53.2 FPS on one T4 · 76 raw tracks → 37 swimmers · 201 tests",
    href: "https://drowning-detection-site.vercel.app",
  },
  {
    n: "02",
    label: "GuardianEye",
    tone: "255 181 71",
    title: "Compliance vision",
    body: "Site video scanned for missing helmets and vests, with ByteTrack identity so one violation is counted once rather than on every frame.",
    metric: "mAP@50 0.891 · precision 0.805 · recall 0.810",
    href: "https://github.com/MohamedMahmoud1-alt/GuardianEye",
  },
  {
    n: "03",
    label: "SCA Bank",
    tone: "255 90 26",
    title: "Banking system",
    body: "Accounts and transfers where every balance change goes through a stored procedure that checks ownership and overdraft, and the web app's database user can do nothing else.",
    metric: "3 money-movement procedures · encrypted national IDs · live on Vercel",
    href: "https://bank-system-tan.vercel.app",
  },
  {
    n: "04",
    label: "Bemo",
    tone: "226 178 112",
    title: "Tool-using assistants",
    body: "A router that picks between search, a calculator, live weather and vision before it answers, in Arabic, English or Franco-Arabic.",
    metric: "Two-stage tool router · 15-turn memory · 4 languages",
    href: "https://github.com/MohamedMahmoud1-alt/Bemo-chatbot",
  },
];

export function Builder() {
  return (
    <section className="section" id="builder">
      <div className="wrap">
        <Reveal>
          <div className="section__head">
            <div>
              <span className="eyebrow">Builder × Engineer</span>
              <h2 className="section__title">
                Built, then <em>measured</em>
              </h2>
            </div>
            <p className="section__intro">
              Not every engineer ships, and not every builder measures. These four went
              both ways: built to run, then held to a number.
            </p>
          </div>
        </Reveal>

        <div className="bgrid">
          {cards.map((card, index) => (
            <Reveal key={card.n} delay={Math.min(index * 70, 210)}>
              <a
                className="bcard"
                href={card.href}
                target="_blank"
                rel="noreferrer noopener"
                style={{ ["--tone-rgb" as string]: card.tone }}
              >
                <span className="bcard__top">
                  <span className="bcard__n">{card.n}</span>
                  <span className="bcard__label">{card.label}</span>
                </span>
                <h3 className="bcard__title">{card.title}</h3>
                <p className="bcard__body">{card.body}</p>
                <span className="bcard__foot">
                  <span className="bcard__metric">{card.metric}</span>
                  <span className="bcard__go" aria-hidden="true">
                    ↗
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
