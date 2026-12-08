"use server";

import { redirect } from "next/navigation";
import { unlockVault } from "@/lib/vault";

export async function unlock(formData: FormData) {
  const slug = String(formData.get("slug") ?? "").replace(/[^a-z0-9-]/g, "");
  const ok = await unlockVault(String(formData.get("key") ?? ""));
  redirect(`/vault/${slug}${ok ? "" : "?error=1"}`);
}
