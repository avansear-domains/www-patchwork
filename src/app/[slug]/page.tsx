import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { ProjectPage } from "@/components/project-page";
import { getAllProjects, getProjectBySlug } from "@/lib/project-store";
import { findLink } from "@/lib/redirects";

// One page per project at /<slug>. Cached; the editor at /cms/p/<slug> revalidates on save.
// Any other slug is checked against the short links (/cms/redirects) before 404ing.
export const revalidate = 3600;
export const generateStaticParams = async () => (await getAllProjects()).map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const p = await getProjectBySlug((await params).slug);
  if (!p) return {};
  const images = [{ url: p.cover.src, width: p.cover.w, height: p.cover.h, alt: p.cover.alt }];
  return {
    title: `${p.title} · avan`,
    description: p.line,
    ...(p.unlisted ? { robots: { index: false, follow: false } } : {}),
    openGraph: { title: p.title, description: p.line, images },
    twitter: { card: "summary_large_image", title: p.title, description: p.line },
  };
}

export default async function Page({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const p = await getProjectBySlug(slug);
  if (p) return <ProjectPage p={p} />;
  const link = await findLink(slug);
  if (link) redirect(link.url);
  notFound();
}
