import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getAllProjects } from "@/lib/project-store";

export const metadata: Metadata = { title: "work · avan", description: "everything i've made, in one list." };

// The index: every project, newest first. Each row is a picture and one sentence.
export const revalidate = 3600;

export default async function Work() {
  const projects = await getAllProjects();
  return (
    <main className="page flex flex-col gap-6 pt-6 pb-16">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tighter">work</h1>
        <span className="font-mono text-xs opacity-70">{projects.length} things, newest first</span>
      </div>
      <ul className="flex flex-col border-t border-fg/30">
        {projects.map((p) => (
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
      </ul>
    </main>
  );
}
