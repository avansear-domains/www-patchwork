"use client";

// The index format from the mockup, shared by work, writings and musix: optional filter chips,
// then one row per thing that opens to show a picture (if any), a sentence and a link.
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type IndexRow = {
  key: string;
  left: string; // year, date or week
  title: string;
  tags: string[]; // small mono labels on the right
  group?: string; // what the filter chips filter on
  img?: { src: string; w: number; h: number; alt: string };
  text: string;
  href?: string;
  linkLabel?: string;
  external?: boolean;
};

export function IndexList({ id, heading, note, rows, filters = true, className = "pt-16" }: { id: string; heading: string; note?: string; rows: IndexRow[]; filters?: boolean; className?: string }) {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState<string | null>(null);
  const groups = [...new Set(rows.map((r) => r.group).filter((g): g is string => !!g))];
  const chips = filters && groups.length > 1 ? ["all", ...groups] : [];
  const shown = rows.filter((r) => filter === "all" || r.group === filter);

  return (
    <section id={id} className={`page flex scroll-mt-6 flex-col gap-4 ${className}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-sm font-medium">{heading}</h2>
        {note && <span className="font-mono text-xs opacity-70">{note}</span>}
      </div>
      {chips.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {chips.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={filter === t}
              onClick={() => setFilter(t)}
              className="min-h-8 cursor-pointer rounded-full border border-fg px-3 text-[13px] aria-pressed:bg-fg aria-pressed:text-bg"
            >
              {t} <span className="opacity-70">{t === "all" ? rows.length : rows.filter((r) => r.group === t).length}</span>
            </button>
          ))}
        </div>
      )}
      <ul className="flex flex-col border-t border-fg/30">
        {shown.map((r) => {
          const isOpen = open === r.key;
          const square = r.img && r.img.w === r.img.h; // album art stays square
          const box = square ? "w-48" : "w-72";
          const link = r.href && (
            <Link href={r.href} {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="w-fit text-sm underline underline-offset-4">
              {r.linkLabel ?? "open"} →
            </Link>
          );
          return (
            <li key={r.key} className="border-b border-fg/30">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : r.key)}
                className="grid min-h-12 w-full cursor-pointer grid-cols-[52px_minmax(0,1fr)_auto] items-center gap-4 px-2 text-left hover:bg-fg/5"
              >
                <span className="font-mono text-xs opacity-70">{r.left}</span>
                <span className="truncate text-[15px]">{r.title}</span>
                <span className="flex items-center gap-3.5 font-mono text-xs">
                  {r.tags.map((t, i) => (
                    <span key={i} className={`hidden max-w-48 truncate sm:inline ${i === r.tags.length - 1 && r.tags.length > 1 ? "min-w-19 text-right" : "opacity-70"}`}>
                      {t}
                    </span>
                  ))}
                  <span className="w-3 text-center" aria-hidden>{isOpen ? "−" : "+"}</span>
                </span>
              </button>
              {isOpen && (
                <div className="flex flex-wrap gap-5 px-2 pt-2 pb-6 sm:pl-[76px]">
                  {r.img &&
                    (r.href ? (
                      <Link href={r.href} {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`block ${box} max-w-full`}>
                        <Image src={r.img.src} width={r.img.w} height={r.img.h} alt={r.img.alt} sizes="288px" className={`${square ? "aspect-square" : "aspect-4/3"} w-full rounded-sm border border-fg/25 object-cover`} />
                      </Link>
                    ) : (
                      <Image src={r.img.src} width={r.img.w} height={r.img.h} alt={r.img.alt} sizes="288px" className={`${square ? "aspect-square" : "aspect-4/3"} ${box} max-w-full rounded-sm border border-fg/25 object-cover`} />
                    ))}
                  <div className="flex max-w-lg flex-[1_1_260px] flex-col gap-3">
                    <p className="leading-relaxed">{r.text}</p>
                    {link}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
