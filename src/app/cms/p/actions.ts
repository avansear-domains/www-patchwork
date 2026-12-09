"use server";

import { revalidatePath } from "next/cache";
import { requireAuth } from "@/lib/auth";
import { getOriginal, getProjectBySlug, writeEdit } from "@/lib/project-store";
import { BLOCK_KINDS, PROJECT_TYPES, type Project } from "@/lib/project-types";
import { upload } from "@/lib/r2";
import { findLink } from "@/lib/redirects";
import { RESERVED } from "@/lib/reserved";
import { redirect } from "next/navigation";

function refresh(slug: string) {
  revalidatePath(`/${slug}`);
  revalidatePath("/patchwork");
  revalidatePath("/archive");
  revalidatePath("/");
}

// Light shape check: the editor builds the object, this just keeps junk out of projects.json.
function check(p: Project, slug: string) {
  const str = (v: unknown) => typeof v === "string";
  if (p.slug !== slug) throw new Error("slug mismatch");
  if (!str(p.title) || !p.title.trim()) throw new Error("title is required");
  if (!Number.isInteger(p.year)) throw new Error("year must be a number");
  if (!PROJECT_TYPES.includes(p.type)) throw new Error("unknown type");
  if (p.depth !== "case study" && p.depth !== "shelf") throw new Error("unknown depth");
  if (!p.cover?.src) throw new Error("cover image is required");
  if (!Array.isArray(p.blocks) || p.blocks.some((b) => !BLOCK_KINDS.includes(b.kind))) throw new Error("bad block");
}

export async function saveProject(slug: string, p: Project) {
  await requireAuth();
  if (!(await getProjectBySlug(slug))) throw new Error("no such project");
  check(p, slug);
  await writeEdit(slug, p);
  refresh(slug);
}

// For a project in code, this throws away the edits. A project made in /cms/p/new has no original, so it's deleted.
export async function resetProject(slug: string) {
  await requireAuth();
  await writeEdit(slug, null);
  refresh(slug);
  return (await getOriginal(slug)) ?? null;
}

// "+" on /patchwork: a blank project, in the archive until it's ready.
export async function createProject(form: FormData) {
  await requireAuth();
  const title = String(form.get("title") ?? "").trim();
  const slug = String(form.get("slug") ?? "").trim().toLowerCase();
  if (!title) throw new Error("give it a title");
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) throw new Error("the link can only use a-z, 0-9 and dashes");
  if (slug === "new" || RESERVED.has(slug) || (await getProjectBySlug(slug))) throw new Error(`/${slug} is already a page on the site`);
  if (await findLink(slug)) throw new Error(`/${slug} is already a short link`);
  const year = new Date().getFullYear();
  await writeEdit(slug, {
    slug, title, year, type: "design", depth: "shelf", unlisted: true, line: "",
    cover: { src: "/logo.png", w: 2400, h: 1257, alt: "" },
    meta: [["year", String(year)]], blocks: [],
  });
  refresh(slug);
  redirect(`/cms/p/${slug}`);
}

export async function uploadImage(slug: string, form: FormData) {
  await requireAuth();
  const f = form.get("file");
  if (!(f instanceof File) || f.size === 0 || !f.type.startsWith("image/")) throw new Error("pick an image");
  const name = f.name.replace(/[^a-zA-Z0-9._-]+/g, "-");
  return upload(`work/${slug.replace(/[^a-z0-9-]/g, "")}/uploads/${Date.now()}-${name}`, f);
}
