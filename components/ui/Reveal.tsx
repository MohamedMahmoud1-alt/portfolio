"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Stagger in milliseconds. */
  delay?: number;
  className?: string;
};

/**
 * Fades and lifts its children in once they enter the viewport. Falls back to
 * fully visible when IntersectionObserver is unavailable or the visitor asks
 * for reduced motion (handled in CSS as well).
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    let answered = false;

    const observer = new IntersectionObserver(
      (entries) => {
        answered = true;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShown(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 }
    );

    observer.observe(node);

    /* If the observer never fires, the content must not stay invisible: a
       reveal is decoration, and losing it should cost the animation, not the
       section. */
    /* Only if the observer never answered at all: that means it is broken in
       this browser, so the content must show anyway. If it did answer, the
       reveal keeps its own timing. */
    const safety = window.setTimeout(() => {
      if (!answered) setShown(true);
    }, 2600);

    return () => {
      observer.disconnect();
      window.clearTimeout(safety);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal${shown ? " is-in" : ""}${className ? ` ${className}` : ""}`}
      style={{ ["--d" as string]: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/**
 * Kept for the pre-rebuild sections that still import them: a plain wrapper
 * and a per-item reveal. New sections use `Reveal` directly.
 */
export function RevealGroup({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

export function RevealItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <Reveal className={className}>{children}</Reveal>;
}
