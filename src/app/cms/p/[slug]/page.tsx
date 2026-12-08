import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { ProjectEditor } from "@/components/project-editor";
import { cmsEnabled, isAuthed } from "@/lib/auth";
import { getEdits, getProjectBySlug } from "@/lib/project-store";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "edit · avan", robots: { index: false, follow: false } };

export default async function EditProject({ params }: PageProps<"/cms/p/[slug]">) {
  if (!cmsEnabled()) notFound();
  const { slug } = await params;
  if (!(await isAuthed())) redirect(`/cms/login?next=${encodeURIComponent(`/cms/p/${slug}`)}`);
  const p = await getProjectBySlug(slug);
  if (!p) notFound();
  const edited = slug in (await getEdits());
  return <ProjectEditor initial={p} edited={edited} />;
}
