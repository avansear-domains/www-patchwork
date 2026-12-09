"use client";

// The filter row used on /work and /writings: one pill per group, solid while that group is showing,
// plus "all" and "none" on the far right.
import { Button } from "@/components/button";

export function FilterPills({ groups, counts, hidden, setHidden, label }: { groups: string[]; counts: Record<string, number>; hidden: string[]; setHidden: (h: string[]) => void; label: string }) {
  const toggle = (g: string) => setHidden(hidden.includes(g) ? hidden.filter((x) => x !== g) : [...hidden, g]);
  const allOn = hidden.length === 0;
  const allOff = groups.every((g) => hidden.includes(g));
  return (
    <div className="flex flex-wrap items-start gap-2" role="group" aria-label={label}>
      {groups.map((g) => {
        const on = !hidden.includes(g);
        return (
          <Button key={g} variant={on ? "solid" : "outline"} aria-pressed={on} title={on ? `hide ${g}` : `show ${g}`} onClick={() => toggle(g)}>
            {g} <span className="tabular-nums">{counts[g] ?? 0}</span>
          </Button>
        );
      })}
      <span className="ml-auto flex gap-2">
        <Button variant="dashed" disabled={allOn} onClick={() => setHidden([])}>
          all
        </Button>
        <Button variant="dashed" disabled={allOff} onClick={() => setHidden([...groups])}>
          none
        </Button>
      </span>
    </div>
  );
}
