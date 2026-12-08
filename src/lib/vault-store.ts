import "server-only";
import { getText } from "@/lib/r2";
import { type Locked, vaultObjectKey } from "@/lib/vault-content";

export async function getLocked(slug: string): Promise<Locked | null> {
  const key = process.env.AVAN_KEY;
  if (!key || !/^[a-z0-9-]+$/.test(slug)) return null;
  const text = await getText(vaultObjectKey(slug, key));
  return text ? (JSON.parse(text) as Locked) : null;
}
