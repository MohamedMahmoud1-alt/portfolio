import { site } from "@/data/site";
import { socials } from "@/data/socials";
import { GithubIcon, LinkedinIcon, KaggleIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";

const sectionLinks = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#journey", label: "Journey" },
  { href: "#proof", label: "Certificates" },
  { href: "#contact", label: "Contact" },
];

function SocialIcon({ icon }: { icon: string }) {
  if (icon === "github") return <GithubIcon />;
  if (icon === "linkedin") return <LinkedinIcon />;
  return <KaggleIcon />;
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <Reveal>
        <div className="footer__grid">
          <div>
            <div className="footer__brand">
              Mohamed <em>Salem</em>
            </div>
            <p className="footer__tagline">
              Computer vision and applied machine learning, built to be measured.
            </p>
          </div>

          <div className="footer__col">
            <h3>Sections</h3>
            {sectionLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>

          <div className="footer__col">
            <h3>Elsewhere</h3>
            {socials
              .filter((social) => social.icon !== "mail" && social.icon !== "phone")
              .map((social) => (
                <a
                  key={social.url}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="footer__social"
                >
                  <SocialIcon icon={social.icon} />
                  {social.label}
                </a>
              ))}
          </div>

          <div className="footer__col">
            <h3>Contact</h3>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
            <a href="/cv/Mohamed_Mahmoud_Salem_CV.pdf" target="_blank" rel="noreferrer">
              CV (PDF)
            </a>
          </div>
        </div>
        </Reveal>
      </div>

      <Reveal>
        <span className="footer__wordmark" aria-hidden="true">
          MOHAMED SALEM
        </span>
      </Reveal>

      <div className="wrap">
        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} {site.name} · Ismailia, Egypt
          </span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
