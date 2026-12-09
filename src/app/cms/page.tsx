import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { AdminPage } from "@/components/admin-list";
import { cmsEnabled, isAuthed } from "@/lib/auth";

// The admin hub (/admin and /edit land here): every key-locked page in one list.
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "admin · avan", robots: { index: false, follow: false } };

export default async function AdminHub() {
  if (!cmsEnabled()) notFound();
  if (!(await isAuthed())) redirect("/cms/login");
  return (
    <AdminPage
      title="admin"
      intro="every page that needs the key. /admin and /edit always bring you back here."
      back={false}
      sections={[
        {
          rows: [
            { href: "/cms/home", title: "home grid", note: "the current favorites on the home page", meta: "/cms/home" },
            { href: "/cms/p", title: "projects", note: "edit any project, add one, move it between patchwork and the archive", meta: "/patchwork/edit" },
            { href: "/cms/w", title: "writings", note: "write, edit and delete posts", meta: "/writings/edit" },
            { href: "/cms/travelogue", title: "map", note: "the travelogue's visited places and wishes", meta: "/cms/travelogue" },
            { href: "/cms/redirects", title: "short links", note: "avansear.com/<anything> → any url", meta: "/redirects" },
          ],
        },
      ]}
    />
  );
}
