import type { Metadata } from "next";
import { ButtonLink } from "@/components/button";
import { ProjectIndex } from "@/components/work-list";
import { getAllProjects } from "@/lib/project-store";

export const metadata: Metadata = { title: "patchwork · avan", description: "everything i've made, in one list.", alternates: { canonical: "/patchwork" } };

// Every listed project, newest first, with type pills to filter. Unlisted ones are on /archive.
export const revalidate = 3600;

export default async function Patchwork() {
  return <ProjectIndex
      title="patchwork"
      action={
        <ButtonLink href="/cms/p/new" variant="dashed" icon aria-label="add a project" title="add a project">
          <span aria-hidden>+</span>
        </ButtonLink>
      }
      projects={(await getAllProjects()).filter((p) => !p.unlisted)} />;
}
