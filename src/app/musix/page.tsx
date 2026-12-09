import type { Metadata } from "next";
import { IndexList, type IndexRow } from "@/components/index-list";
import { MusixHero } from "@/components/musix";
import { MusixSync } from "@/components/musix-sync";
import { getMusix, getSongArt } from "@/lib/musix";

export const metadata: Metadata = { title: "musix · avan", description: "songs i love <3; a new one every week" };
export const revalidate = 3600;

export default async function Musix() {
  const musix = await getMusix();
  const art = await getSongArt(musix.songs.map((s) => s.spotifyTrackId).filter((x): x is string => !!x));
  const rows: IndexRow[] = musix.songs
    .filter((s) => s.week !== musix.now?.week)
    .map((s) => {
      const a = s.spotifyTrackId ? art[s.spotifyTrackId] : undefined;
      const wk = s.week.replace(/^week\s*/i, "");
      return {
        key: `${s.week}-${s.spotifyTrackId ?? s.songName}`,
        left: `wk ${wk}`,
        title: s.songName.toLowerCase(),
        tags: [s.artist.toLowerCase()],
        img: a ? { src: a.art, w: 640, h: 640, alt: `${a.album} album art` } : undefined,
        text: `${s.songName.toLowerCase()} by ${s.artist.toLowerCase()}${a ? `, from ${a.album.toLowerCase()}` : ""}. song of the week for week ${wk}.`,
        href: s.trackUrl ?? undefined,
        linkLabel: "listen on spotify",
        external: true,
      };
    });
  return (
    <main className="flex flex-col pt-6 pb-16">
      <header className="page flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tighter">musix</h1>
        <p className="opacity-80">songs i love &lt;3; i add a new one every week.</p>
      </header>
      <MusixHero now={musix.now} />
      {rows.length > 0 && <IndexList id="archive" heading={`the archive: ${rows.length} songs`} note="newest first" rows={rows} filters={false} className="pt-12" />}
      <MusixSync />
    </main>
  );
}
