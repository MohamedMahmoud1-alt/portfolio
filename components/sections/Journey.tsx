import { journey } from "@/data/journey";
import { Reveal } from "@/components/ui/Reveal";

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
              Everything below is dated and, where the programme issued one, scored. Degree,
              training programmes, leadership and competition results in one line of time.
            </p>
          </div>
        </Reveal>

        <div className="journey">
          {journey.map((entry, index) => (
            <Reveal key={`${entry.year}-${entry.title}`} delay={Math.min(index * 40, 200)}>
              <article className="entry">
                <div className="entry__year">{entry.year}</div>

                <div className="entry__head">
                  <h3 className="entry__title">
                    {entry.title}
                    {entry.tag ? <span className="entry__tag">{entry.tag}</span> : null}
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
      </div>
    </section>
  );
}
