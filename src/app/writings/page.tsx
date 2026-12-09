import type { Metadata } from "next";
import Link from "next/link";
import { WritingList, type WritingRow } from "@/components/writing-list";
import { getWritings } from "@/lib/writings";

export const metadata: Metadata = {
  title: "writings · avan",
  description: "all the stuff i've written :D",
  alternates: { canonical: "/writings", types: { "application/rss+xml": "/rss" } },
};
export const revalidate = 3600;

const month = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", year: "2-digit", timeZone: "UTC" }).toLowerCase().replace(" ", " '");

export default async function Writings() {
  const posts = await getWritings();
  const rows: WritingRow[] = posts.map((w) => ({ slug: w.slug, title: w.title, summary: w.summary, when: month(w.date), year: w.date.slice(0, 4) }));
  return (
    <main className="page flex flex-col gap-6 pt-6 pb-16">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tighter">writings</h1>
        <span className="font-mono text-xs opacity-80">{rows.length} pieces, newest first</span>
      </div>
      <p className="opacity-90">
        all the stuff i&apos;ve written :D there&apos;s an{" "}
        <Link href="/rss" prefetch={false} className="underline underline-offset-4">rss feed</Link> if you wanna do stuff w it.
      </p>
      <WritingList rows={rows} />
    </main>
  );
}
