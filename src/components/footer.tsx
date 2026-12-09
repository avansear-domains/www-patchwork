"use client";

import { useState } from "react";
import { SOCIALS } from "@/lib/site";

const link = "underline underline-offset-4";
const social = (label: string) => SOCIALS.find((s) => s.label === label)!;

function Out({ href, label, me = true }: { href: string; label: string; me?: boolean }) {
  return (
    <a href={href} target="_blank" rel={me ? "noopener noreferrer me" : "noopener noreferrer"} className={link}>
      {label} <span aria-hidden>↗</span>
    </a>
  );
}

// instagram, unsplash, github; the work-y links (resume, linkedin) sit behind "slavery".
export function Footer() {
  const [open, setOpen] = useState(false);
  return (
    <footer className="page flex flex-wrap items-center gap-x-5 gap-y-2 py-16 text-sm">
      {["instagram", "unsplash", "github"].map((l) => (
        <Out key={l} {...social(l)} />
      ))}
      <button type="button" aria-expanded={open} aria-controls="footer-slavery" onClick={() => setOpen((o) => !o)} className={`${link} cursor-pointer`}>
        slavery <span aria-hidden>{open ? "<" : ">"}</span>
      </button>
      {open && (
        <span id="footer-slavery" className="contents">
          <Out href="/resume.pdf" label="resume" me={false} />
          <Out {...social("linkedin")} />
        </span>
      )}
    </footer>
  );
}
