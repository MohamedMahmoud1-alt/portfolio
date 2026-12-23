"use client";

import { useEffect, useState } from "react";
import { primaryCtaLabel, site } from "@/data/site";
import { Monogram } from "@/components/ui/Monogram";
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
        <Monogram height={24} id="nav" />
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
