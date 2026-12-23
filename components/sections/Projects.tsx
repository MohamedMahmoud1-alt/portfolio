import { deckProjects } from "@/data/projects";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight } from "@/components/ui/icons";

const tones: Record<string, string> = {
  signal: "75 42 232",
  teal: "22 158 146",
  amber: "176 118 22",
  ivory: "158 116 56",
};

export function Projects() {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <Reveal>
          <div className="section__head">
            <div>
              <span className="eyebrow">Selected work</span>
              <h2 className="section__title">
                Systems that <em>run</em>
              </h2>
            </div>
            <p className="section__intro">
              Four builds with something measured behind them: a live site, a test suite, a
              benchmark, or a result table. Everything else is listed further down.
            </p>
          </div>
        </Reveal>

        <ol className="deck">
          {deckProjects.map((project, index) => (
            <li
              key={project.slug}
              className="deck__item"
              style={{ ["--i" as string]: index }}
            >
              <Reveal>
                <article
                  className="card"
                  style={{
                    ["--tone-rgb" as string]: tones[project.tone ?? "signal"],
                  }}
                >
                  <div className="card__text">
                    <div className="card__meta">
                      <span className="card__index">
                        {String(index + 1).padStart(2, "0")} /{" "}
                        {String(deckProjects.length).padStart(2, "0")}
                      </span>
                      {project.category}
                    </div>

                    <h3 className="card__title">{project.title}</h3>
                    <p className="card__desc">{project.cardDesc ?? project.overview}</p>

                    {project.metric ? (
                      <ul className="card__metrics">
                        <li>{project.metric}</li>
                      </ul>
                    ) : null}

                    <ul className="chips">
                      {project.technologies.map((tech) => (
                        <li key={tech} className="chip">
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="card__links">
                      {project.liveUrl ? (
                        <a
                          className="tlink"
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                        >
                          Live site
                          <ArrowUpRight />
                        </a>
                      ) : null}
                      {project.githubUrl ? (
                        <a
                          className="tlink"
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                        >
                          Repository
                          <ArrowUpRight />
                        </a>
                      ) : null}
                    </div>
                  </div>

                  <div className="card__media">
                    <img
                      src={project.image}
                      alt={`${project.title} — screenshot`}
                      loading={index === 0 ? "eager" : "lazy"}
                      decoding="async"
                      width={1200}
                      height={800}
                    />
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
