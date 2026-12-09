import type { Metadata } from "next";
import { TravelogueView } from "@/components/travelogue-view";
import { getMarkers } from "@/lib/travelogue";

export const metadata: Metadata = { title: "travelogue · avan", description: "places i've been, and places i want to go", alternates: { canonical: "/travelogue" } };
export const revalidate = 600;

export default async function Travelogue() {
  const rows = await getMarkers();
  return (
    <main className="fit-screen page flex min-h-0 flex-1 flex-col gap-6 pt-6">
      <TravelogueView
        rows={rows}
        token={process.env.NEXT_PUBLIC_ARENARIUM_KEY || process.env.ARENARIUM_TOKEN || process.env.NEXT_PUBLIC_ARENARIUM_TOKEN}
      />
    </main>
  );
}
