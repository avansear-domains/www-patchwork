"use client";

// The travelogue page's interactive part: the visited / wishes toggles and the map they filter.
import { useState } from "react";
import { Button, EditButton } from "@/components/button";
import { TravelogueMap, type MarkerKind, type TravelogueMarkerApiRow } from "@/components/travelogue-map";

export function TravelogueView({ rows, token }: { rows: (TravelogueMarkerApiRow & { marker_type: MarkerKind })[]; token?: string }) {
  const [hidden, setHidden] = useState<MarkerKind[]>([]);
  const count = (k: MarkerKind) => rows.filter((r) => r.marker_type === k).length;
  const toggle = (k: MarkerKind) => setHidden((h) => (h.includes(k) ? h.filter((x) => x !== k) : [...h, k]));
  const kinds: { k: MarkerKind; icon: React.ReactNode }[] = [
    { k: "visited", icon: <span className="size-2.5 rounded-full border-2 border-current" aria-hidden /> },
    { k: "wishes", icon: <span className="text-[15px] leading-none" aria-hidden>★</span> },
  ];

  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold tracking-tighter">travelogue</h1>
          <p className="opacity-80">
            places i&apos;ve been, and places i want to go. made using{" "}
            <a href="https://arenarium.dev/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              arenarium maps
            </a>
            .
          </p>
        </div>
        <div className="flex items-center gap-2" role="group" aria-label="show on the map">
          {kinds.map(({ k, icon }) => {
            const on = !hidden.includes(k);
            return (
              <Button key={k} variant={on ? "solid" : "outline"} aria-pressed={on} title={on ? `hide ${k}` : `show ${k}`} onClick={() => toggle(k)}>
                {icon} {k} <span className="tabular-nums">{count(k)}</span>
              </Button>
            );
          })}
          <EditButton href="/cms/travelogue" label="edit the map" />
        </div>
      </header>
      <div className="relative min-h-80 flex-1 overflow-hidden rounded-sm border border-fg/25">
        <TravelogueMap rows={rows} token={token} hidden={hidden} />
      </div>
    </>
  );
}
