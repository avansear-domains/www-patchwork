import type { Metadata } from "next";
import { ProjectIndex } from "@/components/work-list";
import { getAllProjects } from "@/lib/project-store";

export const metadata: Metadata = { title: "patchwork · avan", description: "everything i've made, in one list.", alternates: { canonical: "/patchwork" } };

// Every listed project, newest first, with type pills to filter. Unlisted ones are on /archive.
export const revalidate = 3600;

export default async function Patchwork() {
  return <ProjectIndex title="patchwork" projects={(await getAllProjects()).filter((p) => !p.unlisted)} />;
}
