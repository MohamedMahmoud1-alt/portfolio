"use client";

import { useEffect } from "react";

/**
 * Scroll-linked motion for the sections.
 *
 * The reference does not reveal its content on a timer: things are already
 * there and they move with the scroll, with a soft glow that builds behind a
 * section as it comes up. This writes one number, --p, onto each section as it
 * crosses the viewport, and the stylesheet turns that number into the glow's
 * scale and opacity and the title's rise. Only a CSS variable and transforms
 * are touched, so nothing here triggers layout.
 */
export function ScrollMotion() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(".section, .finale")
    );
    if (!sections.length) return;

    let frame = 0;

    const paint = () => {
      frame = 0;
      const vh = window.innerHeight || 1;
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        /* 0 while the section is still below the fold, 1 once its top has
           come a third of the way up the screen. */
        const raw = (vh - rect.top) / (vh * 0.66);
        const p = raw < 0 ? 0 : raw > 1 ? 1 : raw;
        section.style.setProperty("--p", p.toFixed(3));
      }
    };

    const request = () => {
      if (!frame) frame = window.requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);

    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
