"use client";

import { useState } from "react";
import { SITE_LINKS, type SiteLink } from "@/lib/site";

const link = "underline underline-offset-4";

function Out({ href, label, profile }: SiteLink) {
  return (
    <a href={href} target="_blank" rel={profile ? "noopener noreferrer me" : "noopener noreferrer"} className={link}>
      {label} <span aria-hidden>↗</span>
    </a>
  );
}

// Order and grouping come from SITE_LINKS in src/lib/site.ts; tucked links hide behind "slavery".
export function Footer() {
  const [open, setOpen] = useState(false);
  return (
    <footer className="page flex flex-wrap items-center gap-x-5 gap-y-2 py-16 text-sm">
      {SITE_LINKS.filter((l) => !l.tucked).map((l) => (
        <Out key={l.href} {...l} />
      ))}
      <button type="button" aria-expanded={open} aria-controls="footer-slavery" onClick={() => setOpen((o) => !o)} className={`${link} cursor-pointer`}>
        slavery <span aria-hidden>{open ? "<" : ">"}</span>
      </button>
      {open && (
        <span id="footer-slavery" className="contents">
          {SITE_LINKS.filter((l) => l.tucked).map((l) => (
            <Out key={l.href} {...l} />
          ))}
        </span>
      )}
    </footer>
  );
}
