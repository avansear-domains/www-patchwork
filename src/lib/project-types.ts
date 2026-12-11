// Types for portfolio projects; the list itself is in src/lib/projects.ts.
// Images live in R2 under work/<slug>/ (see docs/hires.ts); src/content/media.json has their real sizes.
import media from "@/content/media.json";

export type Img = { src: string; w: number; h: number; alt: string };

export type Block =
  | { kind: "text"; label?: string; heading?: string; body: string[] }
  | { kind: "image"; img: Img; caption?: string; paper?: boolean; maxH?: number }
  // Text beside a picture; stacks on phones.
  | { kind: "split"; label?: string; heading?: string; body: string[]; img: Img; paper?: boolean; maxH?: number; imgW?: number; imgLeft?: boolean; more?: Img[] } // picture on the right unless imgLeft; more = extra pictures, shown with the first in a 2 column grid
  | { kind: "gallery"; cols?: 2 | 3 | 4; items: (Img & { caption?: string; title?: string })[]; paper?: boolean }
  | { kind: "quote"; text: string; by?: string }
  | { kind: "list"; heading?: string; items: string[] }
  | { kind: "cards"; heading?: string; items: [title: string, text: string][] }
  | { kind: "video"; youtube: string; caption?: string } // a youtube video, by its id
  | { kind: "section"; title: string }; // a small section heading, like "process"

export const PROJECT_TYPES = ["design", "research", "product", "memories", "art"] as const;
export type ProjectType = (typeof PROJECT_TYPES)[number];
export const BLOCK_KINDS = ["text", "image", "split", "gallery", "quote", "list", "cards", "video", "section"] as const;

export type Project = {
  slug: string;
  title: string;
  year: number;
  type: ProjectType;
  depth: "case study" | "shelf";
  line: string; // the one sentence, used in the index and as the page intro
  cover: Img;
  meta: [label: string, value: string][];
  blocks: Block[];
  outro?: string;
  links?: { label: string; href: string }[];
  thanks?: string;
  locked?: { label: string; href: string }; // a password-locked extra (see /vault)
  hideCover?: boolean; // cover stays the thumbnail and link preview, but isn't shown at the top of the page
  unlisted?: boolean; // reachable by its link only: left out of /work and the sitemap, and not indexed
};

const sizes = media as unknown as Record<string, [number, number]>;
const base = process.env.R2_PUBLIC_URL ?? "";

// w/h are a fallback; the exported size from media.json wins.
export const img = (slug: string, file: string, w: number, h: number, alt: string): Img => {
  const [mw, mh] = sizes[`${slug}/${file}`] ?? [w, h];
  return { src: `${base}/work/${slug}/${file}`, w: mw, h: mh, alt };
};