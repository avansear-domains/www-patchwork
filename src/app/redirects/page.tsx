import { redirect } from "next/navigation";

// The old site managed short links at /redirects; keep that address working.
export default function Redirects() {
  redirect("/cms/redirects");
}
