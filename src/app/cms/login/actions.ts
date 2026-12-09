"use server";

import { redirect } from "next/navigation";
import { checkKey, clearSession, setSession } from "@/lib/auth";

// Only ever send people back inside /cms.
const safeNext = (v: FormDataEntryValue | null) => {
  const s = String(v ?? "");
  return /^\/cms(\/[a-z0-9/_-]*)?$/.test(s) ? s : "/cms";
};

export async function login(formData: FormData) {
  const next = safeNext(formData.get("next"));
  if (!checkKey(String(formData.get("key") ?? ""))) redirect(`/cms/login?error=1&next=${encodeURIComponent(next)}`);
  await setSession();
  redirect(next);
}

export async function logout() {
  await clearSession();
  redirect("/cms/login");
}
