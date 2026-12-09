import type { Metadata } from "next";
import Link from "next/link";
import { TravelogueMap } from "@/components/travelogue-map";
import { getMarkers } from "@/lib/travelogue";

export const metadata: Metadata = { title: "travelogue · avan", description: "places i've been, and places i want to go", alternates: { canonical: "/travelogue" } };
export const revalidate = 600;

const pill = "flex items-center gap-2 rounded-full border border-fg/30 px-3 py-1.5 text-xs";

export default async function Travelogue() {
  const rows = await getMarkers();
  const wishes = rows.filter((r) => r.marker_type === "wishes").length;
  return (
    <main className="page flex flex-col gap-6 pt-6 pb-16">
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
        <div className="flex items-center gap-2" role="region" aria-label="map legend">
          <span className={pill}>
            <span className="size-2.5 rounded-full border-2 border-bg bg-fg outline outline-fg/40" aria-hidden /> visited <span className="tabular-nums">{rows.length - wishes}</span>
          </span>
          <span className={pill}>
            <span className="text-[15px] leading-none" aria-hidden>★</span> wishes <span className="tabular-nums">{wishes}</span>
          </span>
          <Link href="/cms/travelogue" aria-label="edit the map" title="edit the map" className="inline-flex size-9 items-center justify-center border border-dashed border-fg">
            <span aria-hidden>✎</span>
          </Link>
        </div>
      </header>
      <div className="relative h-[72vh] min-h-[420px] overflow-hidden rounded-sm border border-fg/25">
        <TravelogueMap rows={rows} token={process.env.NEXT_PUBLIC_ARENARIUM_KEY || process.env.ARENARIUM_TOKEN || process.env.NEXT_PUBLIC_ARENARIUM_TOKEN} />
      </div>
    </main>
  );
}
