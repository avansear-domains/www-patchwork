import { revalidatePath } from "next/cache";
import { syncSongs, takeSyncSlot } from "@/lib/musix";

// Pinged by <MusixSync /> on every visit to / and /musix, capped at 50 syncs a day (takeSyncSlot).
// If the playlist gained a track, bust the cached pages so the next render shows it.
export async function GET() {
  try {
    if (!(await takeSyncSlot())) return Response.json({ added: false, log: ["Rate limit exceeded"] }, { status: 429 });
    const log = await syncSongs();
    const added = log.some((l) => l.startsWith("Added ") || l.startsWith("Found youtube id"));
    if (added) {
      revalidatePath("/");
      revalidatePath("/musix");
    }
    return Response.json({ added, log });
  } catch (e) {
    console.error("musix sync:", e);
    return Response.json({ added: false, log: [String(e)] }, { status: 500 });
  }
}
