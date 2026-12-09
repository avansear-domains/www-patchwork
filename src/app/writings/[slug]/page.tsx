import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { newTabLinks } from "@/lib/new-tab";
import { formatDate, getWritings } from "@/lib/writings";
import { ButtonLink } from "@/components/button";

export const revalidate = 3600;
export const generateStaticParams = async () => (await getWritings()).map((w) => ({ slug: w.slug }));

const find = async (slug: string) => {
  const all = await getWritings(); // newest first
  const i = all.findIndex((w) => w.slug === slug);
  return i < 0 ? null : { post: all[i], newer: all[i - 1], older: all[i + 1] };
};

export async function generateMetadata({ params }: PageProps<"/writings/[slug]">): Promise<Metadata> {
  const r = await find((await params).slug);
  if (!r) return {};
  const { title, summary } = r.post;
  return {
    title: `${title} · avan`,
    description: summary,
    alternates: { canonical: `/writings/${r.post.slug}` },
    openGraph: { title, description: summary, type: "article", publishedTime: r.post.date, images: [`/og?title=${encodeURIComponent(title)}`] },
    twitter: { card: "summary_large_image", title, description: summary },
  };
}


export default async function Post({ params }: PageProps<"/writings/[slug]">) {
  const r = await find((await params).slug);
  if (!r) notFound();
  const { post, newer, older } = r;
  return (
    <main className="page flex flex-col gap-10 pt-6 pb-16">
      <header className="flex flex-col gap-3">
        <span className="font-mono text-xs opacity-80">writing · {formatDate(post.date)}</span>
        <h1 className="text-4xl leading-tight font-semibold tracking-tighter">{post.title}</h1>
        {post.summary && <p className="text-lg leading-relaxed opacity-90">{post.summary}</p>}
      </header>
      {/* The post's own HTML, written by the site owner in /cms/w. */}
      <article className="writing border-t border-fg/30 pt-8 text-[17px] leading-relaxed" dangerouslySetInnerHTML={{ __html: newTabLinks(post.html) }} />
      <nav className="flex flex-wrap gap-3 border-t border-fg/30 pt-8">
        {older && (
          <ButtonLink href={`/writings/${older.slug}`}>
            <span aria-hidden>←</span> <span className="truncate">{older.title}</span>
          </ButtonLink>
        )}
        {newer && (
          <ButtonLink href={`/writings/${newer.slug}`}>
            <span className="truncate">{newer.title}</span> <span aria-hidden>→</span>
          </ButtonLink>
        )}
        <ButtonLink href="/writings" variant="solid">
          all writings
        </ButtonLink>
      </nav>
    </main>
  );
}
