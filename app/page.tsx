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
        <Journey />

        <section className="section section--tint" id="proof">
          <div className="wrap">
            <div className="section__head">
              <div>
                <span className="eyebrow">Proof</span>
                <h2 className="section__title">
                  Certificates & <em>research</em>
                </h2>
              </div>
              <p className="section__intro">
                Scans of every certificate are in the CV; this is the list with issuers and
                dates. The paper is co-authored and still under review.
              </p>
            </div>

            <Certifications />
            <Research />
          </div>
        </section>

        <MoreWork />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
