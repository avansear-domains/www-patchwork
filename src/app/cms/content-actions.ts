"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { requireAuth } from "@/lib/auth";
import { getProjectBySlug } from "@/lib/project-store";
import { getLinks, LINK_SLUG_RE, writeLinks, type ShortLink } from "@/lib/redirects";
import { writeMarkers, type Marker } from "@/lib/travelogue";
import { getWritings, SLUG_RE, writeWritings, type Writing } from "@/lib/writings";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const RESERVED = new Set(["work", "patchwork", "archive", "writings", "musix", "travelogue", "beyond", "cms", "vault", "api", "resume", "curlyhair", "lost", "redirects", "rss", "sitemap.xml", "robots.txt", "og"]);

/* ---------- writings ---------- */

export async function saveWriting(originalSlug: string | null, w: Writing) {
  await requireAuth();
  const post: Writing = { slug: w.slug.trim(), title: w.title.trim(), summary: w.summary.trim(), date: w.date.trim(), html: w.html.trim() };
  if (!SLUG_RE.test(post.slug)) throw new Error("slug: lowercase letters, numbers, - and _ only");
  if (!post.title) throw new Error("title is required");
  if (!DATE_RE.test(post.date)) throw new Error("date must be yyyy-mm-dd");
  if (!post.html) throw new Error("the post is empty");
  const all = await getWritings();
  if (post.slug !== originalSlug && all.some((p) => p.slug === post.slug)) throw new Error(`/writings/${post.slug} already exists`);
  const next = [...all.filter((p) => p.slug !== originalSlug), post];
  await writeWritings(next);
  revalidatePath("/writings", "layout");
  revalidatePath("/rss");
  revalidatePath("/sitemap.xml");
  return post.slug;
}

export async function deleteWriting(slug: string) {
  await requireAuth();
  await writeWritings((await getWritings()).filter((p) => p.slug !== slug));
  revalidatePath("/writings", "layout");
  revalidatePath("/rss");
  revalidatePath("/sitemap.xml");
}

/* ---------- travelogue ---------- */

export async function saveMarkers(input: Partial<Marker>[]) {
  await requireAuth();
  const markers: Marker[] = input.map((m, i) => {
    const lat = Number(m.latitude), lng = Number(m.longitude);
    if (!Number.isFinite(lat) || lat < -90 || lat > 90) throw new Error(`row ${i + 1}: latitude must be between -90 and 90`);
    if (!Number.isFinite(lng) || lng < -180 || lng > 180) throw new Error(`row ${i + 1}: longitude must be between -180 and 180`);
    const text = String(m.marker_text ?? "").trim();
    if (!text) throw new Error(`row ${i + 1}: the note is empty`);
    return {
      id: m.id || randomUUID(),
      latitude: lat,
      longitude: lng,
      marker_text: text.slice(0, 4000),
      marker_type: m.marker_type === "wishes" ? "wishes" : "visited",
      sort_rank: Number.isFinite(Number(m.sort_rank)) ? Math.round(Number(m.sort_rank)) : 0,
    };
  });
  const seen = new Set<string>();
  for (const m of markers) {
    const k = `${m.latitude},${m.longitude}`;
    if (seen.has(k)) throw new Error(`two markers at the same spot (${k}); the map needs unique coordinates`);
    seen.add(k);
  }
  await writeMarkers(markers);
  revalidatePath("/travelogue");
}

/* ---------- short links ---------- */

export async function saveLink(l: { slug: string; url: string }) {
  await requireAuth();
  const slug = l.slug.trim().toLowerCase();
  if (!LINK_SLUG_RE.test(slug)) throw new Error("slug: lowercase letters, numbers and - only");
  if (RESERVED.has(slug) || (await getProjectBySlug(slug))) throw new Error(`/${slug} is already a page on the site`);
  let url: URL;
  try {
    url = new URL(l.url.trim());
    if (url.protocol !== "https:" && url.protocol !== "http:") throw 0;
  } catch {
    throw new Error("url must start with http:// or https://");
  }
  const all = await getLinks();
  const link: ShortLink = { slug, url: url.toString(), created_at: all.find((x) => x.slug === slug)?.created_at ?? new Date().toISOString() };
  await writeLinks([link, ...all.filter((x) => x.slug !== slug)]);
  revalidatePath(`/${slug}`);
  return link;
}

export async function deleteLink(slug: string) {
  await requireAuth();
  await writeLinks((await getLinks()).filter((x) => x.slug !== slug));
  revalidatePath(`/${slug}`);
}
