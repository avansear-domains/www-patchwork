// Password-locked extras on project pages (e.g. thank-you emails). Same AVAN_KEY as /cms,
// but its own cookie, scoped to /vault, so unlocking here never signs anyone into the CMS.
import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { checkKey } from "@/lib/auth";

const COOKIE = "vault";
const token = () => createHmac("sha256", process.env.AVAN_KEY ?? "").update("vault-session").digest("hex");

export async function vaultOpen() {
  if (!process.env.AVAN_KEY) return false;
  const c = (await cookies()).get(COOKIE)?.value ?? "";
  const a = Buffer.from(c), b = Buffer.from(token());
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function unlockVault(key: string) {
  if (!checkKey(key)) return false;
  (await cookies()).set(COOKIE, token(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/vault",
    maxAge: 60 * 60 * 24 * 30,
  });
  return true;
}
