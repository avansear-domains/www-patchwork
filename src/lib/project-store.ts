// Server-only. Every project lives in R2, in projects.json (one full Project per slug), and is made,
// edited and deleted at /cms/p. (Until Dec 2026 they were files in src/content/projects, still in git
// history; the projects.json from before the move is backed up in R2 under backups/.)
import "server-only";
import { cache } from "react";
import type { Project } from "@/lib/project-types";
import { getText, putText } from "@/lib/r2";
import type { Work } from "@/lib/types";

const KEY = "projects.json";

// Home grid tiles whose project page has a different slug than their title would give.
const WORK_SLUG: Record<string, string> = {
  "01-series-one": "srinagar",
  "02-series-two": "sculpture-sets",
  "03-single": "codeday-bottle",
  "05-series-three": "codeday-kolkata",
  "06-track-two": "rm-guide",
  "07-series-four": "three-weeks",
};

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "work";

const readAll = cache(async (): Promise<Record<string, Project>> => {
  const text = await getText(KEY).catch(() => null);
  return text ? (JSON.parse(text) as Record<string, Project>) : {};
});

/** Saves a project, or deletes it with null. */
export async function writeProject(slug: string, p: Project | null) {
  const text = await getText(KEY).catch(() => null);
  const all = text ? (JSON.parse(text) as Record<string, Project>) : {};
  if (p) all[slug] = p;
  else delete all[slug];
  await putText(KEY, JSON.stringify(all, null, 2) + "\n");
}

export const getAllProjects = cache(async (): Promise<Project[]> =>
  Object.values(await readAll()).sort((a, b) => b.year - a.year));

export async function getProjectBySlug(slug: string) {
  return (await readAll())[slug];
}

// Where a home grid tile's "open" link goes: its project page, if there is one.
export async function workHref(w: Work) {
  const slug = WORK_SLUG[w.id] ?? slugify(w.title);
  return (await getProjectBySlug(slug)) ? `/${slug}` : null;
}
