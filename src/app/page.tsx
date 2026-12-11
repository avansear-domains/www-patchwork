import { Beyond } from "@/components/beyond";
import { Intro } from "@/components/intro";
import { MusixSync } from "@/components/musix-sync";
import { WorkGrid } from "@/components/work-grid";
import { getMusix } from "@/lib/musix";
import { workHref } from "@/lib/project-store";
import { getWorks } from "@/lib/works";

// Cached; the CMS and the page editor call revalidatePath("/") after every save.
export const revalidate = 3600;

export default async function Home() {
  const [works, musix] = await Promise.all([getWorks(), getMusix()]);
  const links = await Promise.all(works.map(async (w) => [w.id, await workHref(w)] as const));
  const pages = Object.fromEntries(links.filter((l): l is [string, string] => !!l[1]));

  return (
    <>
      <Intro />
      <section className="page flex flex-wrap items-baseline justify-between gap-3 pb-3.5">
        <h2 className="text-sm font-medium">current favorites</h2>
        <span className="font-mono text-xs opacity-80">swapped whenever i feel like it</span>
      </section>
      <WorkGrid works={works} musix={musix} pages={pages} />
      <Beyond />
      <MusixSync />
    </>
  );
}
