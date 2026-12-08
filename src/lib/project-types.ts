// Types for portfolio projects; the list itself is in src/lib/projects.ts.
// Images go in public/work/<slug>/ (exported from Figma with `bun run figma --out`, then cropped).

export type Img = { src: string; w: number; h: number; alt: string };

export type Block =
  | { kind: "text"; label?: string; heading?: string; body: string[] }
  | { kind: "image"; img: Img; caption?: string; paper?: boolean; maxH?: number }
  // Text beside a picture; stacks on phones.
  | { kind: "split"; label?: string; heading?: string; body: string[]; img: Img; paper?: boolean; maxH?: number; imgW?: number }
  | { kind: "gallery"; cols?: 2 | 3 | 4; items: (Img & { caption?: string; title?: string })[]; paper?: boolean }
  | { kind: "quote"; text: string; by?: string }
  | { kind: "list"; heading?: string; items: string[] }
  | { kind: "cards"; heading?: string; items: [title: string, text: string][] }
  | { kind: "section"; title: string }; // a small section heading, like "process"

export type Project = {
  slug: string;
  title: string;
  year: number;
  type: "design" | "research" | "brand" | "game" | "product" | "writing";
  depth: "case study" | "shelf";
  line: string; // the one sentence, used in the index and as the page intro
  cover: Img;
  meta: [label: string, value: string][];
  blocks: Block[];
  outro?: string;
  links?: { label: string; href: string }[];
  thanks?: string;
  locked?: { label: string; href: string }; // a password-locked extra (see /vault)
};

export const img = (slug: string, file: string, w: number, h: number, alt: string): Img => ({
  src: `/work/${slug}/${file}`,
  w,
  h,
  alt,
});
