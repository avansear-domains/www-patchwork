// Server-only. Writings are MDX files in the old site's public repo (published there by its writings
// admin), so both sites show the same posts. Read from GitHub, cached for an hour.
export type Writing = { slug: string; title: string; summary: string; date: string; html: string };

const REPO = "avansear-domains/www-avansear";
const DIR = "app/writings/posts";
const headers: HeadersInit = process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {};
const opts = { headers, next: { revalidate: 3600 } };

function parse(raw: string) {
  const m = raw.match(/^---\s*([\s\S]*?)\s*---/);
  const meta: Record<string, string> = {};
  for (const line of (m?.[1] ?? "").split("\n")) {
    const [k, ...v] = line.split(": ");
    if (k.trim()) meta[k.trim()] = v.join(": ").trim().replace(/^['"](.*)['"]$/, "$1");
  }
  return { meta, body: raw.slice(m?.[0].length ?? 0).trim() };
}

export async function getWritings(): Promise<Writing[]> {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${DIR}`, opts);
    if (!res.ok) return [];
    const files = ((await res.json()) as { name: string; download_url: string }[]).filter((f) => f.name.endsWith(".mdx"));
    const posts = await Promise.all(
      files.map(async (f) => {
        const raw = await (await fetch(f.download_url, opts)).text();
        const { meta, body } = parse(raw);
        return { slug: f.name.replace(/\.mdx$/, ""), title: meta.title ?? f.name, summary: meta.summary ?? "", date: meta.publishedAt ?? "", html: body };
      }),
    );
    return posts.sort((a, b) => b.date.localeCompare(a.date));
  } catch {
    return [];
  }
}

export const formatDate = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).toLowerCase();
