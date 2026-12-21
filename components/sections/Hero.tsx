import { availability, site } from "@/data/site";
import { socials } from "@/data/socials";
import {
  ArrowDown,
  DownloadIcon,
  GithubIcon,
  LinkedinIcon,
  KaggleIcon,
} from "@/components/ui/icons";

function SocialIcon({ icon }: { icon: string }) {
  if (icon === "github") return <GithubIcon />;
  if (icon === "linkedin") return <LinkedinIcon />;
  return <KaggleIcon />;
}

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden="true" />

      <div className="wrap">
        <p className="hero__status">{availability}</p>

        <h1 className="hero__name">
          <span className="hero__word" style={{ ["--i" as string]: 0 }}>
            Mohamed
          </span>
          <span className="hero__word hero__word--serif" style={{ ["--i" as string]: 1 }}>
            Salem
          </span>
        </h1>

        <div className="hero__body">
          <div className="hero__lead">
            <p className="hero__role">{site.heroRole}</p>
            <p className="hero__bio">{site.heroBio}</p>

            <div className="hero__cta">
              <a href="#work" className="btn btn--primary">
                See the work
                <span className="btn__arrow">
                  <ArrowDown />
                </span>
              </a>

              <div className="hero__links">
                {socials
                  .filter((social) => social.icon !== "mail" && social.icon !== "phone")
                  .map((social) => (
                    <a
                      key={social.url}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      <SocialIcon icon={social.icon} />
                      {social.label}
                    </a>
                  ))}
                <a href="/cv/Mohamed_Mahmoud_Salem_CV.pdf" target="_blank" rel="noreferrer">
                  <DownloadIcon />
                  CV (PDF)
                </a>
              </div>
            </div>
          </div>

          <div className="hero__aside">
            <div className="hero__orbit" aria-hidden="true" />
            <figure className="hero__figure">
              <img
                src="/images/portrait-cutout.webp"
                alt="Mohamed Salem"
                width={690}
                height={792}
                fetchPriority="high"
              />
            </figure>
          </div>
        </div>

        <ul className="proof">
          {site.proof.map((item) => (
            <li key={item.label} className="proof__item">
              <span className="proof__value">{item.value}</span>
              <span className="proof__label">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
