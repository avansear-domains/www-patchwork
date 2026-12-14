// Draws one character: the colored ball, then its face, its held item, and its head decor on top (horns and halo go behind the ball).
// Pure markup (no hooks), so it works on the server and in the picker. Art comes from lib/character-art.ts.
import { BODY, FACE_ART, HEAD_ART, ITEM_ART, VIEWBOX } from "@/lib/character-art";
import { COLORS, type Character } from "@/lib/characters";

/** Close-up windows, for the little option previews in the picker. */
export const CROP = {
  face: "115 140 275 230",
  head: "60 20 340 270",
  item: "-12 150 536 230",
};

// These decors are drawn behind the ball (in the red frames the circle sits on top of them).
const BEHIND = new Set(["devil_horns", "halo_ring"]);

export function CharacterArt({ character, viewBox = VIEWBOX, className, label = "character" }: { character: Character; viewBox?: string; className?: string; label?: string }) {
  const color = COLORS.find((c) => c.id === character.color)?.hex ?? COLORS[0].hex;
  const face = FACE_ART[character.face];
  const head = character.head === "none" ? null : HEAD_ART[character.head];
  const item = character.item === "none" ? null : ITEM_ART[character.item];
  const behind = character.head !== "none" && BEHIND.has(character.head);
  const headEl = head && <g fill="none" transform={`translate(${head.x} ${head.y})`} dangerouslySetInnerHTML={{ __html: head.svg }} />;
  return (
    <svg viewBox={viewBox} className={className} role="img" aria-label={label}>
      {head && behind && headEl}
      <circle cx={BODY.cx} cy={BODY.cy} r={BODY.r} fill={color} />
      <g fill="none" transform={`translate(${face.x} ${face.y})`} dangerouslySetInnerHTML={{ __html: face.svg }} />
      {item && (
        // pixel art: keep the edges hard. On the left the item is mirrored so it still faces outward.
        <g shapeRendering="crispEdges" transform={character.side === "left" ? `translate(${item.lx + item.w} ${item.y}) scale(-1 1)` : `translate(${item.rx} ${item.y})`}>
          <svg width={item.w} height={item.h} viewBox={`0 0 ${item.vw} ${item.vh}`} overflow="visible" fill="none" dangerouslySetInnerHTML={{ __html: item.svg }} />
        </g>
      )}
      {head && !behind && headEl}
    </svg>
  );
}
