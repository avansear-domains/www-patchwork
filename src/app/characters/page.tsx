import type { Metadata } from "next";
import { readCharacters } from "@/lib/character-store";
import { FRIENDS } from "@/lib/characters";
import { CharacterBuilder } from "./builder";
import { Roster } from "./roster";

// Unlisted like /curlyhair: not linked from anywhere and kept out of search.
export const metadata: Metadata = {
  title: "characters · avan",
  description: "pick a name, build a round little guy, and join the page",
  robots: { index: false, follow: false },
};

// Always fresh: a new submission should show up for the next person who opens the page.
export const dynamic = "force-dynamic";

export default async function Characters() {
  const saved = await readCharacters();
  const picked = FRIENDS.filter((n) => saved[n]).length;
  return (
    <main className="page flex flex-col gap-10 pt-6 pb-16">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tighter">characters</h1>
        <p className="text-sm opacity-70">
          {picked} of {FRIENDS.length} picked. pick your name below, build your guy, hit submit and you&apos;ll show up here.
        </p>
      </header>
      <Roster names={FRIENDS} saved={saved} />
      <CharacterBuilder saved={saved} />
    </main>
  );
}
