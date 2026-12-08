// Uploads private/vault.json (gitignored) to R2, one object per slug, at keys derived from AVAN_KEY.
// Usage: bun run vault   (re-run after changing AVAN_KEY, since the keys move with it)
import { readFile } from "node:fs/promises";
import { putText } from "@/lib/r2";
import { type Locked, vaultObjectKey } from "@/lib/vault-content";

const avanKey = process.env.AVAN_KEY;
if (!avanKey) throw new Error("AVAN_KEY is not set");
const data = JSON.parse(await readFile("private/vault.json", "utf8")) as Record<string, Locked>;
for (const [slug, entry] of Object.entries(data)) {
  await putText(vaultObjectKey(slug, avanKey), JSON.stringify(entry));
  console.log(`  ✓ ${slug} (${entry.letters.length} letters)`);
}
