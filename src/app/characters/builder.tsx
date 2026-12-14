"use client";

// The picker on /characters: choose your name, then a color, face, head decor, held item (and which side
// it's on), watch the preview, and submit. Submitting saves to R2 and the roster at the top refreshes.
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Button, inputClass } from "@/components/button";
import { CROP, CharacterArt } from "@/components/character-art";
import { FACE_ART, HEAD_ART, ITEM_ART } from "@/lib/character-art";
import { COLORS, COLOR_IDS, DEFAULT_CHARACTER, FACE_IDS, FRIENDS, HEAD_IDS, ITEM_IDS, type Character } from "@/lib/characters";
import { saveCharacter } from "./actions";
import { NameTag } from "./name-tag";

const pick = <T,>(xs: readonly T[]): T => xs[Math.floor(Math.random() * xs.length)];

function Group({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <fieldset className="flex min-w-0 flex-col gap-2">
      <legend className="mb-1 text-sm font-medium">
        {title} {hint && <span className="font-normal opacity-60">{hint}</span>}
      </legend>
      {children}
    </fieldset>
  );
}

// One option in a group: a little preview of the character with just that choice swapped in.
function Tile({ on, label, onClick, children }: { on: boolean; label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`flex cursor-pointer flex-col items-center gap-1 border p-1.5 text-xs transition-opacity hover:opacity-75 ${on ? "border-fg ring-1 ring-fg" : "border-fg/30"}`}
    >
      <span className="block w-full bg-[#f6f3ee]">{children}</span>
      {label}
    </button>
  );
}

export function CharacterBuilder({ saved }: { saved: Record<string, Character> }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [c, setC] = useState<Character>(DEFAULT_CHARACTER);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();
  const set = (patch: Partial<Character>) => {
    setMsg(null);
    setC((prev) => ({ ...prev, ...patch }));
  };
  const has = !!name && !!saved[name];

  const chooseName = (n: string) => {
    setName(n);
    setMsg(null);
    // coming back to change yours? start from what you already picked
    if (saved[n]) setC(saved[n]);
  };

  const surprise = () =>
    set({
      color: pick(COLOR_IDS),
      face: pick(FACE_IDS),
      head: pick(["none" as const, ...HEAD_IDS]),
      item: pick(["none" as const, ...ITEM_IDS]),
      side: pick(["left", "right"] as const),
    });

  const submit = () =>
    start(async () => {
      const res = await saveCharacter(name, c);
      if (!res.ok) return setMsg({ ok: false, text: res.error });
      setMsg({ ok: true, text: has ? "updated, you're back up top" : "you're on the page now, check the top" });
      router.refresh();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

  return (
    <section aria-label="make your character" className="grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="flex flex-col gap-4 md:sticky md:top-6 md:self-start">
        <label className="flex flex-col gap-2 text-sm font-medium">
          1. who are you
          <select className={inputClass} value={name} onChange={(e) => chooseName(e.target.value)}>
            <option value="">pick your name…</option>
            {FRIENDS.map((n) => (
              <option key={n} value={n}>
                {n}
                {saved[n] ? "  (already picked)" : ""}
              </option>
            ))}
          </select>
        </label>

        <div className="flex flex-col items-center gap-2 bg-[#f6f3ee] px-3 pt-4 pb-3 text-[#1a1a1a]">
          <NameTag name={name || "your name"} dim={!name} />
          <CharacterArt character={c} label="your character" className="w-full" />
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant="solid" disabled={!name || pending} onClick={submit}>
            {pending ? "saving…" : has ? "update my character" : "add me to the page"}
          </Button>
          <Button onClick={surprise} disabled={pending}>
            surprise me
          </Button>
        </div>
        {!name && <p className="text-sm opacity-60">pick your name above to submit.</p>}
        {msg && (
          <p role="status" className={`text-sm ${msg.ok ? "" : "font-medium underline decoration-wavy underline-offset-4"}`}>
            {msg.text}
          </p>
        )}
      </div>

      <div className="flex min-w-0 flex-col gap-6">
        <Group title="2. color">
          <div className="flex gap-3">
            {COLORS.map((col) => (
              <button
                key={col.id}
                type="button"
                aria-pressed={c.color === col.id}
                aria-label={col.label}
                title={col.label}
                onClick={() => set({ color: col.id })}
                className={`size-11 cursor-pointer rounded-full border border-fg/30 transition-opacity hover:opacity-75 ${c.color === col.id ? "ring-2 ring-fg ring-offset-2 ring-offset-bg" : ""}`}
                style={{ backgroundColor: col.hex }}
              />
            ))}
          </div>
        </Group>

        <Group title="3. face">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {FACE_IDS.map((id) => (
              <Tile key={id} on={c.face === id} label={FACE_ART[id].label} onClick={() => set({ face: id })}>
                <CharacterArt character={{ ...c, face: id, head: "none", item: "none" }} viewBox={CROP.face} label={FACE_ART[id].label} />
              </Tile>
            ))}
          </div>
        </Group>

        <Group title="4. head">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Tile on={c.head === "none"} label="none" onClick={() => set({ head: "none" })}>
              <CharacterArt character={{ ...c, head: "none", item: "none" }} viewBox={CROP.head} label="no head decor" />
            </Tile>
            {HEAD_IDS.map((id) => (
              <Tile key={id} on={c.head === id} label={HEAD_ART[id].label} onClick={() => set({ head: id })}>
                <CharacterArt character={{ ...c, head: id, item: "none" }} viewBox={CROP.head} label={HEAD_ART[id].label} />
              </Tile>
            ))}
          </div>
        </Group>

        <Group title="5. item" hint="(held to one side)">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            <Tile on={c.item === "none"} label="nothing" onClick={() => set({ item: "none" })}>
              <CharacterArt character={{ ...c, head: "none", item: "none" }} viewBox={CROP.item} label="no item" />
            </Tile>
            {ITEM_IDS.map((id) => (
              <Tile key={id} on={c.item === id} label={ITEM_ART[id].label} onClick={() => set({ item: id })}>
                <CharacterArt character={{ ...c, head: "none", item: id }} viewBox={CROP.item} label={ITEM_ART[id].label} />
              </Tile>
            ))}
          </div>
          <div className="flex items-center gap-2" role="group" aria-label="item side">
            <span className="text-sm">which side</span>
            {(["left", "right"] as const).map((s) => (
              <Button key={s} variant={c.side === s ? "solid" : "outline"} aria-pressed={c.side === s} disabled={c.item === "none"} onClick={() => set({ side: s })}>
                {s}
              </Button>
            ))}
          </div>
        </Group>
      </div>
    </section>
  );
}
