"use client";

// The full index from the mockup: filter chips by type, then one row per project that opens
// to show its picture and its one sentence.
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Img } from "@/lib/project-types";

export type IndexRow = { slug: string; title: string; year: number; type: string; depth: string; line: string; cover: Img };

export function WorkIndex({ rows }: { rows: IndexRow[] }) {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState<string | null>(null);
  const types = ["all", ...[...new Set(rows.map((r) => r.type))].sort()];
  const shown = rows.filter((r) => filter === "all" || r.type === filter);

  return (
    <section id="index" className="page flex scroll-mt-6 flex-col gap-4 pt-16">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-sm font-medium">index: everything, {rows.length} things</h2>
        <span className="font-mono text-xs opacity-70">one picture + one sentence</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {types.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={filter === t}
            onClick={() => setFilter(t)}
            className="min-h-8 cursor-pointer rounded-full border border-fg px-3 text-[13px] aria-pressed:bg-fg aria-pressed:text-bg"
          >
            {t} <span className="opacity-70">{t === "all" ? rows.length : rows.filter((r) => r.type === t).length}</span>
          </button>
        ))}
      </div>
      <ul className="flex flex-col border-t border-fg/30">
        {shown.map((r) => {
          const isOpen = open === r.slug;
          return (
            <li key={r.slug} className="border-b border-fg/30">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : r.slug)}
                className="grid min-h-12 w-full cursor-pointer grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-4 px-2 text-left hover:bg-fg/5"
              >
                <span className="font-mono text-xs opacity-70">{r.year}</span>
                <span className="truncate text-[15px]">{r.title}</span>
                <span className="flex items-center gap-3.5 font-mono text-xs">
                  <span className="hidden opacity-70 sm:inline">{r.type}</span>
                  <span className={`hidden min-w-19 text-right sm:inline ${r.depth === "case study" ? "" : "opacity-70"}`}>{r.depth}</span>
                  <span className="w-3 text-center" aria-hidden>{isOpen ? "−" : "+"}</span>
                </span>
              </button>
              {isOpen && (
                <div className="flex flex-wrap gap-5 px-2 pt-2 pb-6 sm:pl-[68px]">
                  <Link href={`/${r.slug}`} className="block w-72 max-w-full">
                    <Image src={r.cover.src} width={r.cover.w} height={r.cover.h} alt={r.cover.alt} sizes="288px" className="aspect-4/3 w-full rounded-sm border border-fg/25 object-cover" />
                  </Link>
                  <div className="flex max-w-lg flex-[1_1_260px] flex-col gap-3">
                    <p className="leading-relaxed">{r.line}</p>
                    <Link href={`/${r.slug}`} className="w-fit text-sm underline underline-offset-4">
                      {r.depth === "case study" ? "read the full write-up" : "open the page"} →
                    </Link>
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
