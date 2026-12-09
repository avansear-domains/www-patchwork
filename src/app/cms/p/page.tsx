import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { AdminPage } from "@/components/admin-list";
import { ButtonLink } from "@/components/button";
import { cmsEnabled, isAuthed } from "@/lib/auth";
import { getAllProjects } from "@/lib/project-store";

// Projects admin (/patchwork/admin, /edit and /add land here).
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "projects admin · avan", robots: { index: false, follow: false } };

export default async function ProjectsAdmin() {
  if (!cmsEnabled()) notFound();
  if (!(await isAuthed())) redirect(`/cms/login?next=${encodeURIComponent("/cms/p")}`);
  const all = await getAllProjects();
  const row = (p: (typeof all)[number]) => ({ href: `/cms/p/${p.slug}`, title: p.title, note: p.line, meta: `${p.year} · ${p.type}` });
  return (
    <AdminPage
      title="projects"
      action={<ButtonLink href="/cms/p/new" variant="solid">+ new project</ButtonLink>}
      sections={[
        { heading: "patchwork", rows: all.filter((p) => !p.unlisted).map(row) },
        { heading: "archive", rows: all.filter((p) => p.unlisted).map(row) },
      ]}
    />
  );
}
