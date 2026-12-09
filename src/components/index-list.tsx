"use client";

// The index format, shared by writings and musix: optional filter pills,
// then one row per thing that opens to show a picture (if any), a sentence and a link.
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FilterPills } from "@/components/filter-pills";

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
  const [hidden, setHidden] = useState<string[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const groups = [...new Set(rows.map((r) => r.group).filter((g): g is string => !!g))];
  const showPills = filters && groups.length > 1;
  const shown = rows.filter((r) => !r.group || !hidden.includes(r.group));

  return (
    <section id={id} className={`page flex scroll-mt-6 flex-col gap-4 ${className}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-sm font-medium">{heading}</h2>
        {note && <span className="font-mono text-xs opacity-80">{note}</span>}
      </div>
      {showPills && (
        <FilterPills label={`filter ${id}`} groups={groups} counts={Object.fromEntries(groups.map((g) => [g, rows.filter((r) => r.group === g).length]))} hidden={hidden} setHidden={setHidden} />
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
                className="grid min-h-12 w-full cursor-pointer grid-cols-[64px_minmax(0,1fr)_auto] items-center gap-4 text-left hover:bg-fg/5 md:grid-cols-[96px_minmax(0,1fr)_auto]"
              >
                <span className="font-mono text-xs opacity-80">{r.left}</span>
                <span className="truncate text-[15px]">{r.title}</span>
                <span className="flex items-center gap-3.5 font-mono text-xs">
                  {r.tags.map((t, i) => (
                    <span key={i} className={`hidden max-w-48 truncate sm:inline ${i === r.tags.length - 1 && r.tags.length > 1 ? "min-w-19 text-right" : "opacity-80"}`}>
                      {t}
                    </span>
                  ))}
                  <span className="w-3 text-center" aria-hidden>{isOpen ? "−" : "+"}</span>
                </span>
              </button>
              {isOpen && (
                <div className="flex flex-wrap gap-5 pt-2 pb-6 sm:pl-20 md:pl-28">
                  {r.img &&
                    (r.href ? (
                      <Link href={r.href} {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`block ${box} max-w-full`}>
                        <Image src={r.img.src} width={r.img.w} height={r.img.h} alt={r.img.alt} sizes="288px" className={`${square ? "aspect-square" : "aspect-4/3"} w-full rounded-sm border border-fg/25 object-cover`} />
                      </Link>
                    ) : (
                      <Image src={r.img.src} width={r.img.w} height={r.img.h} alt={r.img.alt} sizes="288px" className={`${square ? "aspect-square" : "aspect-4/3"} ${box} max-w-full rounded-sm border border-fg/25 object-cover`} />
                    ))}
                  <div className="flex flex-[1_1_260px] flex-col gap-3">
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
