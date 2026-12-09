// One-time move of data the old site (www-avansear) owned into R2.
//   bun scripts/migrate-old-site.ts [writings] [markers] [redirects]
// redirects needs SUPABASE_SERVICE_ROLE_KEY (row security hides that table from the anon key).
// Refuses to overwrite anything already in R2 unless --force.
import { createClient } from "@supabase/supabase-js";
import { getText } from "@/lib/r2";
import { WRITINGS_KEY, writeWritings, type Writing } from "@/lib/writings";
import { MARKERS_KEY, writeMarkers, type Marker } from "@/lib/travelogue";
import { getLinks, writeLinks, type ShortLink } from "@/lib/redirects";

const args = process.argv.slice(2);
const force = args.includes("--force");
const want = (k: string) => args.length === 0 || args.includes(k);

function parse(raw: string) {
  const m = raw.match(/^---\s*([\s\S]*?)\s*---/);
  const meta: Record<string, string> = {};
  for (const line of (m?.[1] ?? "").split("\n")) {
    const [k, ...v] = line.split(": ");
    if (k.trim()) meta[k.trim()] = v.join(": ").trim().replace(/^['"](.*)['"]$/, "$1").replace(/\\'/g, "'");
  }
  return { meta, body: raw.slice(m?.[0].length ?? 0).trim() };
}

if (want("writings")) {
  if ((await getText(WRITINGS_KEY)) && !force) console.log("writings: already in R2, skipping");
  else {
    const list = (await (await fetch("https://api.github.com/repos/avansear-domains/www-avansear/contents/app/writings/posts")).json()) as { name: string; download_url: string }[];
    const posts: Writing[] = [];
    for (const f of list.filter((f) => f.name.endsWith(".mdx"))) {
      const { meta, body } = parse(await (await fetch(f.download_url)).text());
      posts.push({ slug: f.name.replace(/\.mdx$/, ""), title: meta.title ?? f.name, summary: meta.summary ?? "", date: meta.publishedAt ?? "", html: body });
    }
    await writeWritings(posts);
    console.log(`writings: moved ${posts.length}`);
  }
}

if (want("markers")) {
  if ((await getText(MARKERS_KEY)) && !force) console.log("markers: already in R2, skipping");
  else {
    const db = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!);
    const { data, error } = await db.from("travelogue_markers").select("id, latitude, longitude, marker_text, marker_type, sort_rank").order("sort_rank", { ascending: false }).order("created_at", { ascending: true });
    if (error) throw error;
    const markers = (data ?? []).map((m) => ({ ...m, marker_type: m.marker_type === "wishes" ? "wishes" : "visited" })) as Marker[];
    await writeMarkers(markers);
    console.log(`markers: moved ${markers.length}`);
  }
}

if (want("redirects")) {
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!service) console.log("redirects: SUPABASE_SERVICE_ROLE_KEY not set, skipping");
  else if ((await getLinks()).length && !force) console.log("redirects: already in R2, skipping");
  else {
    const db = createClient(process.env.SUPABASE_URL!, service, { auth: { persistSession: false } });
    const { data, error } = await db.from("redirects").select("slug, url, created_at").order("created_at", { ascending: false });
    if (error) throw error;
    await writeLinks((data ?? []) as ShortLink[]);
    console.log(`redirects: moved ${data?.length ?? 0}`);
  }
}
