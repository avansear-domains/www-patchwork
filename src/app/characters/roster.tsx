// The top of /characters: one slot per name. Picked characters show up under their name tag;
// people who haven't picked yet get an empty dashed spot.
import { CharacterArt } from "@/components/character-art";
import { BODY, VIEWBOX } from "@/lib/character-art";
import type { Character } from "@/lib/characters";
import { NameTag } from "./name-tag";

// Characters always sit on a light card, so the black faces and decors read in every site theme.
const CARD = "flex flex-col items-center gap-2 bg-[#f6f3ee] px-3 pt-4 pb-3 text-[#1a1a1a]";

export function Roster({ names, saved }: { names: string[]; saved: Record<string, Character> }) {
  return (
    <ul className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
      {names.map((name) => {
        const c = saved[name];
        return (
          <li key={name} className={`${CARD} ${c ? "" : "border border-dashed border-[#1a1a1a]/40"}`}>
            <NameTag name={name} dim={!c} />
            {c ? (
              <CharacterArt character={c} label={`${name}'s character`} className="w-full" />
            ) : (
              <svg viewBox={VIEWBOX} className="w-full" role="img" aria-label={`${name} hasn't picked a character yet`}>
                <circle cx={BODY.cx} cy={BODY.cy} r={BODY.r} fill="none" stroke="#1a1a1a" strokeOpacity={0.3} strokeWidth={4} strokeDasharray="14 12" />
              </svg>
            )}
            {!c && <span className="text-xs opacity-60">hasn&apos;t picked yet</span>}
          </li>
        );
      })}
    </ul>
  );
}
