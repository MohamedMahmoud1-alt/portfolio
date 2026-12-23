"use client";

import { useEffect, useState } from "react";
import { primaryCtaLabel, site } from "@/data/site";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { ArrowUpRight, CloseIcon, MenuIcon } from "@/components/ui/icons";

const links = [
  { href: "#work", label: "Work", n: "01" },
  { href: "#about", label: "About", n: "02" },
  { href: "#services", label: "Services", n: "03" },
  { href: "#journey", label: "Journey", n: "04" },
  { href: "#awards", label: "Certificates", n: "05" },
  { href: "#contact", label: "Contact", n: "06" },
];

/* MS monogram, drawn as a path so it reads as a wordmark rather than type,
   in the same 600 x 265.2 box and at the same 41 x 18 placement as the
   reference's mark. */
function Monogram() {
  return (
    <svg className="ak" viewBox="0 0 600 265.2" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M8 265 8 28 64 28 126 152 188 28 244 28 244 265 200 265 200 118 126 244 52 118 52 265Z"
      />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="46"
        strokeLinecap="round"
        d="M572 74C548 34 470 26 408 34 336 43 318 92 358 116 392 136 470 132 512 152 566 178 556 232 494 250 438 266 356 258 322 224"
      />
    </svg>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav is-pill${scrolled ? " is-squeezed" : ""}`}>
      <a href="#top" className="nav__brand" aria-label={`${site.name} — back to top`}>
        <Monogram />
        <span>
          Mohamed <em>Salem</em>
        </span>
      </a>

      <nav className="nav__links" aria-label="Sections">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="nav__link">
            <span>{link.n}</span>
            {link.label}
          </a>
        ))}
      </nav>

      <div className="nav__actions">
        <ThemeToggle />
        <a href="#contact" className="btn nav__cta">
          {primaryCtaLabel}
          <span className="btn__arrow">
            <ArrowUpRight />
          </span>
        </a>
        <button
          type="button"
          className="icon-btn nav__toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {open ? (
        <div className="nav__sheet">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}>
            {primaryCtaLabel}
          </a>
        </div>
      ) : null}
    </header>
  );
}
