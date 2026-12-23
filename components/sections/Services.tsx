"use client";

import { useId, useState } from "react";

/* The four things he has actually shipped, from the training and projects on
   his CV. Each row opens in place to say what the work is, what it is built
   with, and offers the enquiry path; there are no prices here on purpose,
   because none exist yet. */
const services = [
  {
    n: "01",
    title: "Computer vision",
    body: "Detection, tracking and counting on live video: YOLO-family models, ByteTrack identity so one person stays one person, and the plumbing that keeps latency low enough to be useful.",
    tags: ["YOLO11", "ByteTrack", "OpenCV", "ONNX", "TensorRT"],
  },
  {
    n: "02",
    title: "Applied ML & evaluation",
    body: "Baselines, ablations and held-out numbers, plus the failure analysis that says when a model should not ship. The drowning detector went from 76 raw track IDs to 37 real swimmers this way.",
    tags: ["PyTorch", "scikit-learn", "TF-IDF", "Ablations", "Benchmarks"],
  },
  {
    n: "03",
    title: "LLM applications",
    body: "Tool routing, retrieval and prompt evaluation for assistants that have to answer in Arabic and English, from the agentic-AI track at DEPI and the Bemo assistant.",
    tags: ["Gemini", "RAG", "Tool routing", "Evaluation"],
  },
  {
    n: "04",
    title: "Data & dashboards",
    body: "Cleaning real datasets in Python and SQL, then reporting what they actually show in Power BI and Excel rather than what the brief hoped they would.",
    tags: ["Python", "Pandas", "SQL Server", "Power BI"],
  },
];

export function Services() {
  const [open, setOpen] = useState<string | null>("01");
  const base = useId();

  return (
    <section className="section" id="services">
      <div className="wrap">
        <div className="section__head">
          <div>
            <span className="eyebrow">What I do</span>
            <h2 className="section__title">
              From data to a <em>deployed system</em>
            </h2>
          </div>
          <p className="section__intro">
            Four things I have actually shipped, in coursework, training and my own
            projects. Each one ends in a number I can point at.
          </p>
        </div>

        <div className="svc">
          {services.map((service) => {
            const isOpen = open === service.n;
            const panelId = `${base}-panel-${service.n}`;
            const triggerId = `${base}-trigger-${service.n}`;

            return (
              <article className={`svc__row${isOpen ? " is-open" : ""}`} key={service.n}>
                <h3 className="svc__head">
                  <button
                    type="button"
                    id={triggerId}
                    className="svc__trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : service.n)}
                  >
                    <span className="svc__n">{service.n}</span>
                    <span className="svc__title">{service.title}</span>
                    <span className="svc__icon" aria-hidden="true">
                      <span />
                      <span />
                    </span>
                  </button>
                </h3>

                <div
                  className="svc__panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                >
                  <div className="svc__panel-clip">
                    <div className="svc__panel-inner">
                      <p className="svc__body">{service.body}</p>
                      <p className="svc__tags">
                        {service.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </p>
                      <a className="svc__ask" href="#contact">
                        Ask about this
                        <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="svc__foot">
          Have a problem that looks like one of these?{" "}
          <a href="#contact">Tell me what it has to do</a> and I will come back with a
          scope.
        </p>
      </div>
    </section>
  );
}
