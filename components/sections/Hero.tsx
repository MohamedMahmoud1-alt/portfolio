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

/* Composition follows the reference: full viewport, the name split either side
   of a square portrait, the portrait's bottom edge faded into the page, a
   circle outline behind it, the role and bio bottom-left, the accent call to
   action and the link grid bottom-right. */
export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden="true" />

      <div className="wrap">
        <p className="hero__status">{availability}</p>

        <div className="hero__stage">
          <div className="hero__orbit" aria-hidden="true" />

          <h1 className="hero__name">
            <span className="hero__word hero__word--l" style={{ ["--i" as string]: 0 }}>
              Mohamed
            </span>
            <span
              className="hero__word hero__word--r hero__word--serif"
              style={{ ["--i" as string]: 1 }}
            >
              Salem
            </span>
          </h1>

          <figure className="hero__figure">
            <img
              src="/images/portrait-keyed-v4.webp"
              alt="Mohamed Salem"
              width={760}
              height={950}
              fetchPriority="high"
            />
          </figure>
        </div>

        <div className="hero__foot">
          <div className="hero__lead">
            <p className="hero__role">{site.heroRole}</p>
            <p className="hero__bio">{site.heroBio}</p>
          </div>

          <div className="hero__aside">
            <a href="#work" className="btn btn--primary btn--accent hero__cta">
              Explore the work
              <span className="btn__arrow">
                <ArrowDown />
              </span>
            </a>

            <div className="hero__grid">
              <a href="/cv/Mohamed_Mahmoud_Salem_CV.pdf" target="_blank" rel="noreferrer">
                <DownloadIcon />
                Download CV
              </a>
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
              <a href="#contact">Get in touch</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
