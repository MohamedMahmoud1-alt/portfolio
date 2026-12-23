import { site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

export function About() {
  return (
    <section className="section section--tint" id="about">
      <div className="wrap">
        <Reveal>
          <div className="section__head">
            <div>
              <span className="eyebrow">About</span>
              <h2 className="section__title">
                Built to be <em>measured</em>
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="about">
          <Reveal>
            <p className="about__quote">
              {site.aboutQuote.replace("can't fake", "can’t fake")}
            </p>
            <div className="about__copy">
              {site.aboutParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <dl className="facts">
              {site.facts.map((fact) => (
                <div className="fact" key={fact.k}>
                  <dt>{fact.k}</dt>
                  <dd>{fact.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
