import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { WritingEditor } from "@/components/content-editors";
import { cmsEnabled, isAuthed } from "@/lib/auth";
import { getWritings } from "@/lib/writings";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "edit writing · avan", robots: { index: false, follow: false } };

export default async function EditWriting({ params }: PageProps<"/cms/w/[slug]">) {
  if (!cmsEnabled()) notFound();
  const { slug } = await params;
  if (!(await isAuthed())) redirect(`/cms/login?next=${encodeURIComponent(`/cms/w/${slug}`)}`);
  const all = await getWritings();
  const post = slug === "new" ? null : all.find((w) => w.slug === slug);
  if (post === undefined) notFound();
  return <WritingEditor key={slug} initial={post} all={all.map(({ slug, title, date }) => ({ slug, title, date }))} />;
}
