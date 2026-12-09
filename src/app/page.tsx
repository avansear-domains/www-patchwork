import { Beyond } from "@/components/beyond";
import { Footer } from "@/components/footer";
import { IndexList, type IndexRow } from "@/components/index-list";
import { Intro } from "@/components/intro";
import { MusixSync } from "@/components/musix-sync";
import { WorkGrid } from "@/components/work-grid";
import { getMusix } from "@/lib/musix";
import { getAllProjects, workHref } from "@/lib/project-store";
import { getWorks } from "@/lib/works";

// Cached; the CMS and the page editor call revalidatePath("/") after every save.
export const revalidate = 3600;

export default async function Home() {
  const [works, musix, projects] = await Promise.all([getWorks(), getMusix(), getAllProjects()]);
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

  return (
    <>
      <Intro />
      <section className="page flex flex-wrap items-baseline justify-between gap-3 pb-3.5">
        <h2 className="text-sm font-medium">current favorites</h2>
        <span className="font-mono text-xs opacity-70">swapped whenever i feel like it</span>
      </section>
      <WorkGrid works={works} musix={musix} pages={pages} />
      <IndexList id="index" heading={`index: everything, ${workRows.length} things`} note="one picture + one sentence" rows={workRows} />
      <Beyond />
      <Footer />
      <MusixSync />
    </>
  );
}
