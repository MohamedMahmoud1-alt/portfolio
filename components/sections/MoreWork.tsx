import { moreProjects } from "@/data/projects";
import { Reveal } from "@/components/ui/Reveal";

export function MoreWork() {
  return (
    <section className="section" id="more-work">
      <div className="wrap">
        <Reveal>
          <div className="section__head">
            <div>
              <span className="eyebrow">More work</span>
              <h2 className="section__title">
                The rest of the <em>bench</em>
              </h2>
            </div>
            <p className="section__intro">
              Coursework and team projects, kept because they show range: medical imaging,
              multilingual NLP, signal processing, expert systems and classical ML.
            </p>
          </div>
        </Reveal>

        <div className="workrows">
          {moreProjects.map((project, index) => {
            const href = project.liveUrl ?? project.githubUrl;
            const label = project.liveUrl ? "Live" : project.githubUrl ? "Repo" : "—";

            return (
              <Reveal key={project.slug} delay={Math.min(index * 30, 180)}>
                <div className="workrow">
                  <span className="num">{String(index + 1).padStart(2, "0")}</span>
                  <span className="workrow__title">
                    {href ? (
                      <a href={href} target="_blank" rel="noreferrer noopener">
                        {project.title}
                      </a>
                    ) : (
                      project.title
                    )}
                  </span>
                  <span className="workrow__cat">{project.category}</span>
                  <span className="workrow__go">{label}</span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
