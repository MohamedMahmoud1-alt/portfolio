"use client";

import { useState } from "react";
import { certificates } from "@/data/certificates";
import { Reveal } from "@/components/ui/Reveal";

const ordered = [...certificates].sort((a, b) => b.sortDate.localeCompare(a.sortDate));
const essential = ordered.filter((cert) => cert.tier === "essential");
const rest = ordered.filter((cert) => cert.tier !== "essential");

export function Certifications() {
  const [open, setOpen] = useState(false);
  const visible = open ? [...essential, ...rest] : essential;

  return (
    <div>
      <div className="certs">
        {visible.map((cert, index) => (
          <Reveal key={cert.id} delay={Math.min(index * 30, 180)}>
            <div className="cert">
              <span className="cert__num">{String(index + 1).padStart(2, "0")}</span>
              <span className="cert__title">{cert.title}</span>
              <span className="cert__issuer">{cert.issuer}</span>
              <span className="cert__date">{cert.date}</span>
            </div>
          </Reveal>
        ))}
      </div>

      <button type="button" className="certs__more" onClick={() => setOpen((value) => !value)}>
        {open ? "Show fewer" : `Show all ${ordered.length} certificates`}
        <span aria-hidden="true">{open ? "↑" : "↓"}</span>
      </button>
    </div>
  );
}
