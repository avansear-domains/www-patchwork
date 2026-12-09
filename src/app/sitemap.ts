import type { MetadataRoute } from "next";
import { getAllProjects } from "@/lib/project-store";
import { SITE_URL } from "@/lib/site";
import { getWritings } from "@/lib/writings";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, writings] = await Promise.all([getAllProjects().then((ps) => ps.filter((p) => !p.unlisted)), getWritings()]);
  const page = (path: string, priority: number, lastModified?: string): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${path}`,
    lastModified: lastModified ? new Date(lastModified) : undefined,
    changeFrequency: "monthly",
    priority,
  });
  return [
    page("", 1),
    page("/patchwork", 0.9),
    page("/writings", 0.8, writings[0]?.date),
    page("/musix", 0.6),
    page("/travelogue", 0.6),
    page("/beyond", 0.5),
    ...projects.map((p) => ({ ...page(`/${p.slug}`, p.depth === "case study" ? 0.8 : 0.5), images: [p.cover.src] })),
    ...writings.map((w) => page(`/writings/${w.slug}`, 0.6, w.date)),
  ];
}
