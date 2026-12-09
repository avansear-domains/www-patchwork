import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { AdminPage } from "@/components/admin-list";
import { ButtonLink } from "@/components/button";
import { cmsEnabled, isAuthed } from "@/lib/auth";
import { getWritings } from "@/lib/writings";

// Writings admin (/writings/admin, /edit and /add land here).
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "writings admin · avan", robots: { index: false, follow: false } };

export default async function WritingsAdmin() {
  if (!cmsEnabled()) notFound();
  if (!(await isAuthed())) redirect(`/cms/login?next=${encodeURIComponent("/cms/w")}`);
  const posts = await getWritings();
  return (
    <AdminPage
      title="writings"
      action={<ButtonLink href="/cms/w/new" variant="solid">+ new writing</ButtonLink>}
      sections={[{ heading: `${posts.length} pieces`, rows: posts.map((w) => ({ href: `/cms/w/${w.slug}`, title: w.title, note: w.summary, meta: w.date })) }]}
    />
  );
}
