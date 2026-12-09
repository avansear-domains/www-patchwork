// Server-only. Every project on the site, in one list:
//  1. the projects written in code (src/content/projects),
//  2. the home grid's works that have no project page of their own (from works.json),
//  3. with edits made at /cms/p/<slug> laid on top (projects.json in R2: one full Project per edited slug).
import "server-only";
import { cache } from "react";
import type { Project, ProjectType } from "@/lib/project-types";
import { projects as written } from "@/lib/projects";
import { getText, putText } from "@/lib/r2";
import type { Work } from "@/lib/types";
import { getWorks } from "@/lib/works";

const EDITS = "projects.json";

// Grid works that already have a project page: the grid tile links there instead of making a new entry.
export const WORK_TO_PROJECT: Record<string, string> = {
  "03-single": "codeday-bottle",
  "05-series-three": "codeday-kolkata",
  "06-track-two": "rm-guide",
};

// Index details for grid works that become their own entries. Anything not listed still shows up, with defaults.
const WORK_META: Record<string, { slug: string; year: number; type: ProjectType; line?: string }> = {
  "01-series-one": { slug: "srinagar", year: 2026, type: "memories", line: "srinagar, j&k, in 2026: ze trip, and some codeday action <3" },
  "02-series-two": { slug: "sculpture-sets", year: 2024, type: "art", line: "plaster moulds and sculpture sets, including my logo's a and v cast in one piece." },
  "04-track-one": { slug: "fav-photos", year: 2024, type: "memories", line: "my fav photos of all time <3" },
  "07-series-four": { slug: "three-weeks", year: 2026, type: "memories", line: "a week each in lucknow, hyderabad and bangalore. so much fun." },
};

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "work";
const GUESS = 1600; // R2 photos have no stored size; pictures render at their natural ratio anyway (h-auto)

function fromWork(w: Work): Project | null {
  if (WORK_TO_PROJECT[w.id] || w.media.type !== "images") return null;
  const m = WORK_META[w.id] ?? { slug: slugify(w.title), year: new Date().getFullYear(), type: "memories" as const };
  const pic = (src: string, alt: string) => ({ src, w: GUESS, h: GUESS, alt });
  return {
    slug: m.slug,
    title: w.title.replace(/[.;,]\s*$/, ""),
    year: m.year,
    type: m.type,
    depth: "shelf",
    line: m.line ?? w.description ?? w.title,
    cover: pic(w.thumbnail, w.title),
    meta: [],
    blocks: [
      ...(w.description ? [{ kind: "text" as const, body: [w.description] }] : []),
      {
        kind: "gallery" as const,
        cols: 3 as const,
        items: w.media.items.map((it, i) => ({ ...pic(it.src, `${w.title}, ${i + 1}`), ...(it.caption && !w.description ? { caption: it.caption } : {}) })),
      },
    ],
    links: w.link ? [{ label: "see more", href: w.link }] : undefined,
  };
}

export async function getEdits(): Promise<Record<string, Project>> {
  const text = await getText(EDITS).catch(() => null);
  return text ? (JSON.parse(text) as Record<string, Project>) : {};
}

export async function writeEdit(slug: string, p: Project | null) {
  const edits = await getEdits();
  if (p) edits[slug] = p;
  else delete edits[slug];
  await putText(EDITS, JSON.stringify(edits, null, 2) + "\n");
}

// The original (unedited) version of a project, for "reset".
export async function getOriginal(slug: string): Promise<Project | undefined> {
  const works = await getWorks().catch(() => []);
  return written.find((p) => p.slug === slug) ?? works.map(fromWork).find((p) => p?.slug === slug) ?? undefined;
}

export const getAllProjects = cache(async (): Promise<Project[]> => {
  const [works, edits] = await Promise.all([getWorks().catch(() => [] as Work[]), getEdits()]);
  const base = [...written, ...works.map(fromWork).filter((p): p is Project => !!p)];
  const made = Object.values(edits).filter((e) => !base.some((p) => p.slug === e.slug)); // made in /cms/p/new
  return [...base.map((p) => edits[p.slug] ?? p), ...made].sort((a, b) => b.year - a.year);
});

export async function getProjectBySlug(slug: string) {
  return (await getAllProjects()).find((p) => p.slug === slug);
}

// Where a home grid tile's "open" link goes: its project page.
export async function workHref(w: Work) {
  const slug = WORK_TO_PROJECT[w.id] ?? WORK_META[w.id]?.slug ?? slugify(w.title);
  return `/${slug}`;
}
