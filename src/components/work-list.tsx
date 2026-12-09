"use client";

// The /work list with its type pills, which work like the travelogue's: solid means that type is showing.
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FilterPills } from "@/components/filter-pills";
import { PROJECT_TYPES, type Img, type ProjectType } from "@/lib/project-types";

export type WorkRow = { slug: string; title: string; line: string; year: number; type: ProjectType; depth: string; cover: Img };

// A whole listing page (/patchwork, /archive): title, count, pills and the list.
export function ProjectIndex({ title, projects, pills = true, action }: { title: string; projects: (WorkRow & Record<string, unknown>)[]; pills?: boolean; action?: React.ReactNode }) {
  return (
    <main className="page flex flex-col gap-6 pt-6 pb-16">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold tracking-tighter">{title}</h1>
          <span className="font-mono text-xs opacity-70">{projects.length} {projects.length === 1 ? "thing" : "things"}, newest first</span>
        </div>
        {action}
      </div>
      <WorkList pills={pills} rows={projects.map(({ slug, title, line, year, type, depth, cover }) => ({ slug, title, line, year, type, depth, cover }))} />
    </main>
  );
}

export function WorkList({ rows, pills = true }: { rows: WorkRow[]; pills?: boolean }) {
  const [hidden, setHidden] = useState<ProjectType[]>([]);
  const types = PROJECT_TYPES.filter((t) => rows.some((r) => r.type === t));
  const shown = rows.filter((r) => !hidden.includes(r.type));

  return (
    <>
      {pills && <FilterPills label="show types" groups={types} counts={Object.fromEntries(types.map((t) => [t, rows.filter((r) => r.type === t).length]))} hidden={hidden} setHidden={(h) => setHidden(h as ProjectType[])} />}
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
                <span className="md:hidden"> · </span>
                <br className="hidden md:inline" />
                {p.depth}
              </span>
            </Link>
          </li>
        ))}
        {shown.length === 0 && <li className="py-6 text-sm opacity-70">nothing here with everything off. turn a type back on.</li>}
      </ul>
    </>
  );
}
