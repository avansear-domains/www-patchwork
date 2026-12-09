// Server-only. Writings live in R2 as one JSON list (writings/posts.json), edited at /cms/w.
// They were moved over from the old site's repo by scripts/migrate-old-site.ts.
import { cache } from "react";
import { getText, putText } from "@/lib/r2";

export type Writing = { slug: string; title: string; summary: string; date: string; html: string };

export const WRITINGS_KEY = "writings/posts.json";
export const SLUG_RE = /^[a-z0-9]+(?:[-_][a-z0-9]+)*$/;

export const getWritings = cache(async (): Promise<Writing[]> => {
  try {
    const raw = await getText(WRITINGS_KEY);
    const posts = raw ? (JSON.parse(raw) as Writing[]) : [];
    return posts.sort((a, b) => b.date.localeCompare(a.date));
  } catch (e) {
    console.error("writings:", e);
    return [];
  }
});

export async function writeWritings(posts: Writing[]) {
  await putText(WRITINGS_KEY, JSON.stringify(posts, null, 2));
}

export const formatDate = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).toLowerCase();

