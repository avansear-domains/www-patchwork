// Locked content shown at /vault/<slug> after entering AVAN_KEY. The repo is public, so the text
// never lives here: it is in R2 at a key derived from AVAN_KEY (unguessable without it), uploaded
// from the gitignored private/vault.json with `bun run vault`.
import { createHmac } from "node:crypto";

export type Letter = { from: string; date: string; subject?: string; body: string[] };
export type Locked = { title: string; intro?: string; letters: Letter[] };

export const vaultObjectKey = (slug: string, avanKey: string) =>
  `vault/${createHmac("sha256", avanKey).update(`vault-file:${slug}`).digest("hex")}.json`;
