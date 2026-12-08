import { Beyond } from "@/components/beyond";
import { Footer } from "@/components/footer";
import { Intro } from "@/components/intro";
import { MusixSync } from "@/components/musix-sync";
import { WorkGrid } from "@/components/work-grid";
import { WorkIndex } from "@/components/work-index";
import { getMusix } from "@/lib/musix";
import { getAllProjects, workHref } from "@/lib/project-store";
import { getWorks } from "@/lib/works";

// Cached; the CMS and the page editor call revalidatePath("/") after every save.
export const revalidate = 3600;

export default async function Home() {
  const [works, musix, projects] = await Promise.all([getWorks(), getMusix(), getAllProjects()]);
  const pages = Object.fromEntries(await Promise.all(works.map(async (w) => [w.id, await workHref(w)] as const)));
  const rows = projects.map(({ slug, title, year, type, depth, line, cover }) => ({ slug, title, year, type, depth, line, cover }));
  return (
    <>
      <Intro />
      <section className="page flex flex-wrap items-baseline justify-between gap-3 pb-3.5">
        <h2 className="text-sm font-medium">current favorites</h2>
        <span className="font-mono text-xs opacity-70">swapped whenever i feel like it</span>
      </section>
      <WorkGrid works={works} musix={musix} pages={pages} />
      <WorkIndex rows={rows} />
      <Beyond />
      <Footer />
      <MusixSync />
    </>
  );
}
