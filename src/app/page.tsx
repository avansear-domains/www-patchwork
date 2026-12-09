import { Beyond } from "@/components/beyond";
import { Footer } from "@/components/footer";
import { IndexList, type IndexRow } from "@/components/index-list";
import { Intro } from "@/components/intro";
import { MusixSync } from "@/components/musix-sync";
import { WorkGrid } from "@/components/work-grid";
import { getMusix, getSongArt } from "@/lib/musix";
import { getAllProjects, workHref } from "@/lib/project-store";
import { getWritings } from "@/lib/writings";
import { getWorks } from "@/lib/works";

// Cached; the CMS and the page editor call revalidatePath("/") after every save.
export const revalidate = 3600;

const month = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "short", year: "2-digit", timeZone: "UTC" }).toLowerCase().replace(" ", " '");

export default async function Home() {
  const [works, musix, projects, writings] = await Promise.all([getWorks(), getMusix(), getAllProjects(), getWritings()]);
  const art = await getSongArt(musix.songs.map((s) => s.spotifyTrackId).filter((x): x is string => !!x));
  const pages = Object.fromEntries(await Promise.all(works.map(async (w) => [w.id, await workHref(w)] as const)));

  const workRows: IndexRow[] = projects.map((p) => ({
    key: p.slug,
    left: String(p.year),
    title: p.title,
    tags: [p.type, p.depth],
    group: p.type,
    img: p.cover,
    text: p.line,
    href: `/${p.slug}`,
    linkLabel: p.depth === "case study" ? "read the full write-up" : "open the page",
  }));

  const writingRows: IndexRow[] = writings
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((w) => ({
      key: w.slug,
      left: month(w.date),
      title: w.title,
      tags: [],
      group: w.date.slice(0, 4),
      text: w.summary,
      href: w.url,
      linkLabel: "read it",
      external: true,
    }));

  const songRows: IndexRow[] = musix.songs.map((s) => {
    const a = s.spotifyTrackId ? art[s.spotifyTrackId] : undefined;
    const wk = s.week.replace(/^week\s*/i, "");
    return {
      key: `${s.week}-${s.spotifyTrackId ?? s.songName}`,
      left: `wk ${wk}`,
      title: s.songName,
      tags: [s.artist],
      img: a ? { src: a.art, w: 640, h: 640, alt: `${a.album} album art` } : undefined,
      text: `${s.songName} by ${s.artist}${a ? `, from ${a.album}` : ""}. my song of the week for week ${wk}.`,
      href: s.trackUrl ?? undefined,
      linkLabel: "listen on spotify",
      external: true,
    };
  });

  return (
    <>
      <Intro />
      <section className="page flex flex-wrap items-baseline justify-between gap-3 pb-3.5">
        <h2 className="text-sm font-medium">current favorites</h2>
        <span className="font-mono text-xs opacity-70">swapped whenever i feel like it</span>
      </section>
      <WorkGrid works={works} musix={musix} pages={pages} />
      <IndexList id="index" heading={`index: everything, ${workRows.length} things`} note="one picture + one sentence" rows={workRows} />
      {writingRows.length > 0 && <IndexList id="writings" heading={`writings: ${writingRows.length} pieces`} note="stuff i've written :D" rows={writingRows} />}
      {songRows.length > 0 && <IndexList id="musix" heading={`musix: ${songRows.length} songs of the week`} note="newest first" rows={songRows} filters={false} />}
      <Beyond />
      <Footer />
      <MusixSync />
    </>
  );
}
