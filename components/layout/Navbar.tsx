"use client";

import { useEffect, useState } from "react";
import { primaryCtaLabel } from "@/data/site";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";

const links = [
  { href: "#work", label: "Work", n: "01" },
  { href: "#about", label: "About", n: "02" },
  { href: "#journey", label: "Journey", n: "03" },
  { href: "#proof", label: "Certificates", n: "04" },
  { href: "#contact", label: "Contact", n: "05" },
];

export function Navbar() {
  const [pill, setPill] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setPill(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${pill ? " is-pill" : ""}`}>
      <a href="#top" className="nav__brand">
        Mohamed <em>Salem</em>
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
        <a href="#contact" className="btn btn--primary nav__cta">
          {primaryCtaLabel}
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
