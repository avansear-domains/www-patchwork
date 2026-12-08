import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectPage } from "@/components/project-page";
import { getProject, projects } from "@/lib/projects";

// One page per project at /<slug>; anything else 404s.
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  const images = [{ url: p.cover.src, width: p.cover.w, height: p.cover.h, alt: p.cover.alt }];
  return {
    title: `${p.title} — avan`,
    description: p.line,
    openGraph: { title: p.title, description: p.line, images },
    twitter: { card: "summary_large_image", title: p.title, description: p.line },
  };
}

export default async function Page({ params }: PageProps<"/[slug]">) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  return <ProjectPage p={p} />;
}
