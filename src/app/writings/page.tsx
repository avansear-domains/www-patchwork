import type { Metadata } from "next";
import Link from "next/link";
import { IndexList, type IndexRow } from "@/components/index-list";
import { getWritings } from "@/lib/writings";
import { ButtonLink } from "@/components/button";

export const metadata: Metadata = {
  title: "writings · avan",
  description: "all the stuff i've written :D",
  alternates: { canonical: "/writings", types: { "application/rss+xml": "/rss" } },
};
export const revalidate = 3600;

const month = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", year: "2-digit", timeZone: "UTC" }).toLowerCase().replace(" ", " '");

export default async function Writings() {
  const posts = await getWritings();
  const rows: IndexRow[] = posts.map((w) => ({
    key: w.slug,
    left: month(w.date),
    title: w.title,
    tags: [],
    group: w.date.slice(0, 4),
    text: w.summary || w.title,
    href: `/writings/${w.slug}`,
    linkLabel: "read it",
  }));
  return (
    <main className="flex flex-col pt-6 pb-16">
      <header className="page flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold tracking-tighter">writings</h1>
          <ButtonLink href="/cms/w/new" variant="dashed" icon aria-label="write something new" title="write something new">
            <span aria-hidden>+</span>
          </ButtonLink>
        </div>
        <p className="opacity-80">
          all the stuff i&apos;ve written :D there&apos;s an{" "}
          <Link href="/rss" prefetch={false} className="underline underline-offset-4">rss feed</Link> if you wanna do stuff w it.
        </p>
      </header>
      <IndexList id="writings" heading={`${rows.length} pieces, newest first`} rows={rows} className="pt-8" />
    </main>
  );
}
