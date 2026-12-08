// Server-only. The Figma shelf: frames exported from Figma files by scripts/figma-export.ts,
// stored in R2 under figma/<fileKey>/, with metadata in figma.json.
import { getText, putText } from "@/lib/r2";

export const FIGMA_KEY = "figma.json";

export type FigmaFrame = { id: string; name: string; page: string; src: string };

export type FigmaEntry = {
  key: string; // Figma file key
  name: string; // file name in Figma
  figmaUrl: string;
  lastModified: string; // ISO, from Figma; used to skip unchanged files
  frames: FigmaFrame[];
  // Hand-edited fields: the export script never overwrites these.
  line: string; // the one sentence
  status: "backlog" | "shelf" | "case-study" | "hidden";
};

export async function getFigmaShelf(): Promise<FigmaEntry[]> {
  const text = await getText(FIGMA_KEY);
  if (!text) return [];
  return (JSON.parse(text) as { files: FigmaEntry[] }).files;
}

export async function writeFigmaShelf(files: FigmaEntry[]) {
  const sorted = [...files].sort((a, b) => b.lastModified.localeCompare(a.lastModified));
  await putText(FIGMA_KEY, JSON.stringify({ files: sorted }, null, 2) + "\n");
}
