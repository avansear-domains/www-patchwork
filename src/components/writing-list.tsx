"use client";

// /writings: like /patchwork, every row shows the title and its one-line summary; clicking opens the post.
import Link from "next/link";
import { useState } from "react";
import { FilterPills } from "@/components/filter-pills";

export type WritingRow = { slug: string; title: string; summary: string; when: string; year: string };

export function WritingList({ rows }: { rows: WritingRow[] }) {
  const [hidden, setHidden] = useState<string[]>([]);
  const years = [...new Set(rows.map((r) => r.year))];
  const shown = rows.filter((r) => !hidden.includes(r.year));
  return (
    <>
      {years.length > 1 && (
        <FilterPills label="show years" groups={years} counts={Object.fromEntries(years.map((y) => [y, rows.filter((r) => r.year === y).length]))} hidden={hidden} setHidden={setHidden} />
      )}
      <ul className="flex flex-col border-t border-fg/30">
        {shown.map((w) => (
          <li key={w.slug} className="border-b border-fg/30">
            <Link href={`/writings/${w.slug}`} className="grid grid-cols-[64px_minmax(0,1fr)] items-baseline gap-4 py-3 hover:bg-fg/5 md:grid-cols-[96px_minmax(0,1fr)]">
              <span className="font-mono text-xs opacity-70">{w.when}</span>
              <span className="flex flex-col gap-1">
                <span className="font-medium">{w.title}</span>
                {w.summary && <span className="text-sm leading-snug opacity-80">{w.summary}</span>}
              </span>
            </Link>
          </li>
        ))}
        {shown.length === 0 && <li className="py-6 text-sm opacity-70">nothing here with everything off. turn a year back on.</li>}
      </ul>
    </>
  );
}
