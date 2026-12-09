import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { LinksEditor } from "@/components/content-editors";
import { cmsEnabled, isAuthed } from "@/lib/auth";
import { getLinks } from "@/lib/redirects";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "short links · avan", robots: { index: false, follow: false } };

export default async function EditRedirects() {
  if (!cmsEnabled()) notFound();
  if (!(await isAuthed())) redirect(`/cms/login?next=${encodeURIComponent("/cms/redirects")}`);
  const h = await headers();
  const origin = `${h.get("x-forwarded-proto") ?? "https"}://${h.get("host")}`;
  return <LinksEditor initial={await getLinks()} origin={origin} />;
}
