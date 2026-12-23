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
import { Services } from "@/components/sections/Services";
import { Builder } from "@/components/sections/Builder";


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
        <Builder />
        <Marquee />

        <Services />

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
