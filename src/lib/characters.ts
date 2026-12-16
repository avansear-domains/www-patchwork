// /characters: who is on the page and every choice a character is made of.
// Safe to import from client and server code (the saving side lives in character-store.ts).
import { FACE_ART, HEAD_ART, ITEM_ART } from "@/lib/character-art";

/** The names in the picker. Add or remove friends here; each shows exactly as spelled, capitals and all. */
export const FRIENDS = ["Cloud____________", "Parnika", "F1shf1shh", "Zatara", "Prince349K", "Ramiz", "Vangmay", "Kush", "Partho", "XDDarthVader", "Krispy", "Aana"];

export const COLORS = [
  { id: "red", label: "red", hex: "#C13206" },
  { id: "purple", label: "purple", hex: "#6A36C0" },
  { id: "green", label: "green", hex: "#398018" },
  { id: "yellow", label: "yellow", hex: "#FEBF04" },
] as const;

export type ColorId = (typeof COLORS)[number]["id"];
export type FaceId = keyof typeof FACE_ART;
export type HeadId = keyof typeof HEAD_ART;
export type ItemId = keyof typeof ITEM_ART;
/** Which side of the screen the held item sits on. */
export type Side = "left" | "right";

export type Character = { color: ColorId; face: FaceId; head: HeadId | "none"; item: ItemId | "none"; side: Side };

export const COLOR_IDS = COLORS.map((c) => c.id) as ColorId[];
export const FACE_IDS = Object.keys(FACE_ART) as FaceId[];
export const HEAD_IDS = Object.keys(HEAD_ART) as HeadId[];
export const ITEM_IDS = Object.keys(ITEM_ART) as ItemId[];

export const DEFAULT_CHARACTER: Character = { color: "red", face: "calm", head: "none", item: "none", side: "right" };

/** Checks something that came from a browser or from storage; null if any part isn't a real choice. */
export function parseCharacter(raw: unknown): Character | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const color = COLOR_IDS.find((c) => c === r.color);
  const face = FACE_IDS.find((f) => f === r.face);
  const head = r.head === "none" ? "none" : HEAD_IDS.find((h) => h === r.head);
  const item = r.item === "none" ? "none" : ITEM_IDS.find((i) => i === r.item);
  const side = r.side === "left" || r.side === "right" ? r.side : undefined;
  if (!color || !face || !head || !item || !side) return null;
  return { color, face, head, item, side };
}
