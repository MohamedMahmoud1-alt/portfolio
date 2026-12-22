import { research } from "@/data/research";
import { Reveal } from "@/components/ui/Reveal";

export function Research() {
  return (
    <Reveal delay={80}>
      <article className="research">
        <div>
          <span className="eyebrow">Research · {research.status}</span>
          <h3 className="research__title">{research.title}</h3>
          <p className="research__note">{research.note}</p>
        </div>

        <div className="research__meta">
          {research.metrics.map((metric) => (
            <div key={metric.label}>
              <span>{metric.label}</span>
              <span>{metric.value}</span>
            </div>
          ))}
          <div>
            <span>Benchmarked against</span>
            <span>{research.benchmarkedAgainst.join(", ")}</span>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
