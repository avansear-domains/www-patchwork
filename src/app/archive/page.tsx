import type { Metadata } from "next";
import { ProjectIndex } from "@/components/work-list";
import { getAllProjects } from "@/lib/project-store";

// The unlisted projects: same layout as /patchwork. Not in the navbar or the sitemap, and not indexed.
export const metadata: Metadata = { title: "archive · avan", description: "the unlisted stuff.", robots: { index: false, follow: false } };
export const revalidate = 3600;

export default async function Archive() {
  return <ProjectIndex title="archive" pills={false} projects={(await getAllProjects()).filter((p) => p.unlisted)} />;
}
