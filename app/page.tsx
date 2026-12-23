import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { About } from "@/components/sections/About";
import { Marquee } from "@/components/sections/Marquee";
import { Journey } from "@/components/sections/Journey";
import { Certifications } from "@/components/sections/Certifications";
import { Research } from "@/components/sections/Research";
import { MoreWork } from "@/components/sections/MoreWork";
import { Contact } from "@/components/sections/Contact";
import { site } from "@/data/site";
import { education } from "@/data/education";
import { Reveal } from "@/components/ui/Reveal";

/* Services block, reshaped from the reference's "From idea to launch".
   The content is his: the four things he has actually shipped, taken from
   the training and projects on his CV. */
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

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.legalName,
    jobTitle: site.role,
    description: site.seoDescription,
    url: site.url,
    image: `${site.url}/images/avatar.jpg`,
    email: `mailto:${site.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ismailia",
      addressCountry: "EG",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: education.institution,
    },
    sameAs: [
      "https://github.com/MohamedMahmoud1-alt",
      "https://www.linkedin.com/in/mohamed-mahmoud-mohamed-salem/",
      "https://www.kaggle.com/mohamedmahmoud1775",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Marquee />

        <section className="section" id="services">
          <div className="wrap">
            <Reveal>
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
            </Reveal>

            <div className="services__list">
              {services.map((service) => (
                <article className="services__row" key={service.n}>
                  <span className="services__n">{service.n}</span>
                  <h3 className="services__title">{service.title}</h3>
                  <div>
                    <p className="services__body">{service.body}</p>
                    <p className="services__tags">
                      {service.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Journey />

        <section className="finale" id="open">
          <div className="wrap finale__inner">
            <div className="finale__letters" aria-label="Open">
              <span aria-hidden="true">O</span>
              <span aria-hidden="true">p</span>
              <span aria-hidden="true">e</span>
              <span aria-hidden="true">n</span>
            </div>
            <div className="finale__copy">
              <span className="eyebrow">Availability</span>
              <h2 className="section__title">
                To AI/ML engineering <em>internships</em>
              </h2>
              <p>
                Fourth-year AI engineering student in Ismailia, looking for a computer
                vision or applied ML team to join — on-site in Egypt, hybrid, or remote.
              </p>
              <div className="finale__cta">
                <a href="#contact" className="btn btn--primary btn--accent">
                  Start the conversation
                </a>
              </div>
            </div>
          </div>
        </section>

        <MoreWork />

        <section className="section section--tint" id="awards">
          <div className="wrap">
            <Reveal>
              <div className="section__head">
                <div>
                  <span className="eyebrow">Verified learning</span>
                  <h2 className="section__title">
                    Certificates &amp; <em>research</em>
                  </h2>
                </div>
                <p className="section__intro">
                  Scans of every certificate are in the CV; this is the list with issuers and
                  dates. The paper is co-authored and still under review.
                </p>
              </div>
            </Reveal>

            <Research />
            <Certifications />
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
