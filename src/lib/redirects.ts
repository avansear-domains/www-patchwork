// Server-only. Short links (avansear.com/<slug> → any url), edited at /cms/redirects.
// Stored in R2 under a key derived from AVAN_KEY, since the bucket is publicly readable
// and the full list shouldn't be browsable.
import { createHmac } from "node:crypto";
import { cache } from "react";
import { getText, putText } from "@/lib/r2";

export type ShortLink = { slug: string; url: string; created_at: string };
export const LINK_SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const key = () => `redirects/${createHmac("sha256", process.env.AVAN_KEY ?? "").update("redirects").digest("hex").slice(0, 32)}.json`;

// Uncached read, for src/proxy.ts (which runs outside React, so it can't use cache()).
export async function readLinks(): Promise<ShortLink[]> {
  if (!process.env.AVAN_KEY) return [];
  try {
    const raw = await getText(key());
    return raw ? (JSON.parse(raw) as ShortLink[]) : [];
  } catch (e) {
    console.error("redirects:", e);
    return [];
  }
}

export const getLinks = cache(readLinks);

export async function writeLinks(links: ShortLink[]) {
  await putText(key(), JSON.stringify(links, null, 2));
}

export async function findLink(slug: string) {
  return (await getLinks()).find((l) => l.slug === slug) ?? null;
}
