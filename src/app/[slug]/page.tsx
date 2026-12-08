import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectPage } from "@/components/project-page";
import { getAllProjects, getProjectBySlug } from "@/lib/project-store";

// One page per project at /<slug>. Cached; the editor at /cms/p/<slug> revalidates on save.
export const revalidate = 3600;
export const generateStaticParams = async () => (await getAllProjects()).map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const p = await getProjectBySlug((await params).slug);
  if (!p) return {};
  const images = [{ url: p.cover.src, width: p.cover.w, height: p.cover.h, alt: p.cover.alt }];
  return {
    title: `${p.title} · avan`,
    description: p.line,
    openGraph: { title: p.title, description: p.line, images },
    twitter: { card: "summary_large_image", title: p.title, description: p.line },
  };
}

export default async function Page({ params }: PageProps<"/[slug]">) {
  const p = await getProjectBySlug((await params).slug);
  if (!p) notFound();
  return <ProjectPage p={p} />;
}
