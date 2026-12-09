import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { NewProjectForm } from "@/components/new-project-form";
import { cmsEnabled, isAuthed } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "new project · avan", robots: { index: false, follow: false } };

export default async function NewProject() {
  if (!cmsEnabled()) notFound();
  if (!(await isAuthed())) redirect(`/cms/login?next=${encodeURIComponent("/cms/p/new")}`);
  return (
    <main className="page flex flex-col gap-6 pt-6 pb-16">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tighter">new project</h1>
        <p className="opacity-90">it starts in the archive, so nobody sees it on patchwork until you move it there in the editor.</p>
      </div>
      <NewProjectForm />
    </main>
  );
}
