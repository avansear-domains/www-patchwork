"use client";

// The /work list with its type pills, which work like the travelogue's: solid means that type is showing.
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/button";
import { PROJECT_TYPES, type Img, type ProjectType } from "@/lib/project-types";

export type WorkRow = { slug: string; title: string; line: string; year: number; type: ProjectType; depth: string; cover: Img };

export function WorkList({ rows }: { rows: WorkRow[] }) {
  const [hidden, setHidden] = useState<ProjectType[]>([]);
  const types = PROJECT_TYPES.filter((t) => rows.some((r) => r.type === t));
  const shown = rows.filter((r) => !hidden.includes(r.type));
  const toggle = (t: ProjectType) => setHidden((h) => (h.includes(t) ? h.filter((x) => x !== t) : [...h, t]));

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="show types">
        {types.map((t) => {
          const on = !hidden.includes(t);
          return (
            <Button key={t} variant={on ? "solid" : "outline"} aria-pressed={on} title={on ? `hide ${t}` : `show ${t}`} onClick={() => toggle(t)}>
              {t} <span className="tabular-nums">{rows.filter((r) => r.type === t).length}</span>
            </Button>
          );
        })}
      </div>
      <ul className="flex flex-col border-t border-fg/30">
        {shown.map((p) => (
          <li key={p.slug} className="border-b border-fg/30">
            <Link href={`/${p.slug}`} className="grid grid-cols-[64px_minmax(0,1fr)] items-center gap-4 py-3 hover:bg-fg/5 md:grid-cols-[96px_minmax(0,1fr)_auto]">
              <Image src={p.cover.src} width={p.cover.w} height={p.cover.h} alt="" className="aspect-square w-full rounded-sm border border-fg/25 object-cover" sizes="96px" />
              <span className="flex flex-col gap-1">
                <span className="font-medium">{p.title}</span>
                <span className="text-sm leading-snug opacity-80">{p.line}</span>
              </span>
              <span className="col-start-2 font-mono text-xs opacity-70 md:col-start-auto md:text-right">
                {p.year} · {p.type}
                <br />
                {p.depth}
              </span>
            </Link>
          </li>
        ))}
        {shown.length === 0 && <li className="py-6 text-sm opacity-70">nothing here with those off. turn a type back on.</li>}
      </ul>
    </>
  );
}
