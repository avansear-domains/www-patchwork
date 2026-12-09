// Server-only. Travelogue markers live in R2 (travelogue/markers.json), edited at /cms/travelogue.
// Moved over from the old site's Supabase table by scripts/migrate-old-site.ts.
import { cache } from "react";
import type { TravelogueMarkerApiRow } from "@/components/travelogue-map";
import { getText, putText } from "@/lib/r2";

export type Marker = TravelogueMarkerApiRow & { marker_type: "visited" | "wishes" };
export const MARKERS_KEY = "travelogue/markers.json";

export const getMarkers = cache(async (): Promise<Marker[]> => {
  try {
    const raw = await getText(MARKERS_KEY);
    return raw ? (JSON.parse(raw) as Marker[]) : [];
  } catch (e) {
    console.error("travelogue:", e);
    return [];
  }
});

export async function writeMarkers(markers: Marker[]) {
  await putText(MARKERS_KEY, JSON.stringify(markers, null, 2));
}
