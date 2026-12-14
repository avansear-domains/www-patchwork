// Server-only. Everyone's character lives in R2 in characters.json, one entry per name:
// { "<name>": { color, face, head, item, side, at } }. Same idea as projects.json in project-store.ts.
import "server-only";
import { type Character, parseCharacter } from "@/lib/characters";
import { getText, putText } from "@/lib/r2";

const KEY = "characters.json";

export type SavedCharacter = Character & { at: string };

// Throws if R2 can't be reached or the file is corrupt, so a save never overwrites what it couldn't read.
async function load(): Promise<Record<string, SavedCharacter>> {
  const text = await getText(KEY);
  if (!text) return {};
  const raw = JSON.parse(text) as Record<string, unknown>;
  const all: Record<string, SavedCharacter> = {};
  for (const [name, v] of Object.entries(raw)) {
    const c = parseCharacter(v);
    if (c) all[name] = { ...c, at: String((v as { at?: unknown }).at ?? "") };
  }
  return all;
}

/** Everyone who has picked a character so far (empty if storage can't be read, so the page still loads). */
export async function readCharacters(): Promise<Record<string, SavedCharacter>> {
  try {
    return await load();
  } catch (e) {
    console.error("characters: couldn't read characters.json", e);
    return {};
  }
}

/** Adds or replaces one person's character. */
export async function writeCharacter(name: string, c: Character) {
  const all = await load();
  all[name] = { ...c, at: new Date().toISOString() };
  await putText(KEY, JSON.stringify(all, null, 2) + "\n");
}
