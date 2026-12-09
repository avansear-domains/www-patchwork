import type { Metadata } from "next";
import { WorkList } from "@/components/work-list";
import { getAllProjects } from "@/lib/project-store";

export const metadata: Metadata = { title: "work · avan", description: "everything i've made, in one list." };

// Every project, newest first, with type pills to filter.
export const revalidate = 3600;

export default async function Work() {
  const projects = (await getAllProjects()).filter((p) => !p.unlisted);
  return (
    <main className="page flex flex-col gap-6 pt-6 pb-16">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tighter">work</h1>
        <span className="font-mono text-xs opacity-70">{projects.length} things, newest first</span>
      </div>
      <WorkList rows={projects.map(({ slug, title, line, year, type, depth, cover }) => ({ slug, title, line, year, type, depth, cover }))} />
    </main>
  );
}
