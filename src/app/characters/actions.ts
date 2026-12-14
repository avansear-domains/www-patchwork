"use server";

import { revalidatePath } from "next/cache";
import { writeCharacter } from "@/lib/character-store";
import { FRIENDS, parseCharacter } from "@/lib/characters";

export type SaveResult = { ok: true } | { ok: false; error: string };

// Anyone with the link can submit, so only a listed name and real choices are ever stored (never raw art).
export async function saveCharacter(name: string, raw: unknown): Promise<SaveResult> {
  if (!FRIENDS.includes(name)) return { ok: false, error: "pick your name from the list first" };
  const character = parseCharacter(raw);
  if (!character) return { ok: false, error: "something in that character isn't a real choice, try again" };
  try {
    await writeCharacter(name, character);
  } catch (e) {
    console.error("characters: save failed", e);
    return { ok: false, error: "couldn't save that, try again in a sec" };
  }
  revalidatePath("/characters");
  return { ok: true };
}
