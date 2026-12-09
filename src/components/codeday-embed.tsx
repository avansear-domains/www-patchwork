"use client";

// The codeday.org easter egg: their live site in a frame, already scrolled to the bottom where the footer is.
// codeday.org won't let another site scroll its page, so the frame is as tall as their whole page and the box
// around it is what scrolls. Heights measured Dec 2026; if their page changes a lot, update these numbers.
import { useEffect, useRef } from "react";

// Measured with their scripts off (the frame runs none): their full page height at that width.
const LAYOUTS = [
  { maxWidth: 640, width: 390, height: 11277}, // their phone layout
  { maxWidth: Infinity, width: 1280, height: 7578}, // their desktop layout, scaled to fit
];

export function CodedayEmbed() {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const el = box.current, f = frame.current;
    if (!el || !f) return;
    const fit = () => {
      const l = LAYOUTS.find((x) => el.clientWidth <= x.maxWidth)!;
      const scale = el.clientWidth / l.width;
      f.style.width = `${l.width}px`;
      f.style.height = `${l.height}px`;
      f.style.transform = `scale(${scale})`;
      (f.parentElement as HTMLElement).style.height = `${l.height * scale}px`;
      el.scrollTop = el.scrollHeight; // all the way down, where the illustrations are
    };
    fit();
    f.addEventListener("load", fit);
    window.addEventListener("resize", fit);
    return () => {
      f.removeEventListener("load", fit);
      window.removeEventListener("resize", fit);
    };
  }, []);

  return (
    <div ref={box} className="relative min-h-80 flex-1 overflow-y-auto rounded-sm border border-fg/25 bg-white">
      <div className="relative w-full overflow-hidden">
        {/* no scripts inside: the page still draws, and their cookie popup can't cover the footer */}
        <iframe ref={frame} src="https://www.codeday.org/" title="codeday.org" sandbox="" loading="eager" className="absolute top-0 left-0 origin-top-left border-0" />
      </div>
    </div>
  );
}
