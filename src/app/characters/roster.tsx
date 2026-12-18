// The top of /characters: one slot per name. Picked characters show up under their name tag;
// people who haven't picked yet get an empty dashed spot. Picked ones come first, five to a row.
import { CharacterArt } from "@/components/character-art";
import { BODY, VIEWBOX } from "@/lib/character-art";
import type { Character } from "@/lib/characters";
import { NameTag } from "./name-tag";

const CARD = "flex flex-col items-center gap-2 px-3 pt-4 pb-3";

export function Roster({ names, saved }: { names: string[]; saved: Record<string, Character> }) {
  return (
    <ul className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
      {[...names.filter((n) => saved[n]), ...names.filter((n) => !saved[n])].map((name) => {
        const c = saved[name];
        return (
          <li key={name} className={`${CARD} ${c ? "" : "border border-dashed border-fg/40"}`}>
            <NameTag name={name} dim={!c} />
            {c ? (
              <CharacterArt character={c} label={`${name}'s character`} className="w-full" />
            ) : (
              <svg viewBox={VIEWBOX} className="w-full" role="img" aria-label={`${name} hasn't picked a character yet`}>
                <circle cx={BODY.cx} cy={BODY.cy} r={BODY.r} fill="none" stroke="currentColor" strokeOpacity={0.3} strokeWidth={4} strokeDasharray="14 12" />
              </svg>
            )}
            {!c && <span className="text-xs opacity-60">hasn&apos;t picked yet</span>}
          </li>
        );
      })}
    </ul>
  );
}
