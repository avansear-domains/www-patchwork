// Server-only. Travelogue markers live in Supabase (same project as musix); edited from the old site's admin.
import { createClient } from "@supabase/supabase-js";
import type { TravelogueMarkerApiRow } from "@/components/travelogue-map";

export async function getMarkers(): Promise<TravelogueMarkerApiRow[]> {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) return [];
  const { data, error } = await createClient(url, key)
    .from("travelogue_markers")
    .select("id, latitude, longitude, marker_text, marker_type, sort_rank")
    .order("sort_rank", { ascending: false })
    .order("created_at", { ascending: true });
  if (error) console.error("travelogue:", error.message);
  return (data ?? []) as TravelogueMarkerApiRow[];
}
