import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { MarkerEditor } from "@/components/content-editors";
import { cmsEnabled, isAuthed } from "@/lib/auth";
import { getMarkers } from "@/lib/travelogue";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "edit travelogue · avan", robots: { index: false, follow: false } };

export default async function EditTravelogue() {
  if (!cmsEnabled()) notFound();
  if (!(await isAuthed())) redirect(`/cms/login?next=${encodeURIComponent("/cms/travelogue")}`);
  return <MarkerEditor initial={await getMarkers()} />;
}
