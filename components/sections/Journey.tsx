import { journey } from "@/data/journey";
import { Reveal } from "@/components/ui/Reveal";

/* One label per year, not one per row: the year repeats down the rail
   otherwise, which reads as a bug rather than a timeline. */
const years = [...new Set(journey.map((entry) => entry.year))];

export function Journey() {
  return (
    <section className="section section--tint-2" id="journey">
      <div className="wrap">
        <Reveal>
          <div className="section__head">
            <div>
              <span className="eyebrow">Journey</span>
              <h2 className="section__title">
                Training, <em>roles</em>, results
              </h2>
            </div>
            <p className="section__intro">
              Everything below is dated and, where the programme issued one, scored.
              Degree, training programmes, leadership and competition results in one line
              of time.
            </p>
          </div>
        </Reveal>

        <div className="journey">
          {years.map((year) => (
            <div className="jgroup" key={year}>
              <div className="jgroup__year">{year}</div>

              {journey
                .filter((entry) => entry.year === year)
                .map((entry, index) => (
                  <Reveal
                    key={`${entry.year}-${entry.title}`}
                    delay={Math.min(index * 40, 160)}
                  >
                    <article className="entry">
                      <div className="entry__head">
                        <h3 className="entry__title">
                          {entry.title}
                          {entry.tag ? (
                            <span className="entry__tag">{entry.tag}</span>
                          ) : null}
                        </h3>
                        <p className="entry__org">
                          {entry.org} · {entry.period}
                        </p>
                      </div>

                      <ul className="entry__bullets">
                        {entry.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
