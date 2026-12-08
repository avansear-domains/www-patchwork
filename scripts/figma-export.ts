// Export the top-level frames of Figma files to R2 and record them in figma.json.
//
//   bun run figma <figma url or file key> [...more]
//   bun run figma --project <project id>        every file in a Figma team project
//
// Flags:
//   --per-page <n> frames from each page (default 1), so every page gets a cover
//   --max <n>      frames per file in total (default 12)
//   --nodes <ids>  export exactly these node ids (comma-separated, e.g. 28:7,42:24); for one file only
//   --scale <n>    export scale (default 2)
//   --force        re-export files that haven't changed since the last run
//   --dry-run      list what would be exported; touch nothing
//   --out <dir>    save PNGs to a local folder instead of R2 (figma.json is not touched)
//
// Needs FIGMA_TOKEN (a Figma personal access token with file_content:read, plus projects:read for --project)
// and the R2_* vars, in .env.local. Bun loads it automatically.
//
// Re-running is safe: `line` and `status` you wrote in figma.json are kept, and files whose
// lastModified hasn't changed are skipped.

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";
import { getFigmaShelf, writeFigmaShelf, type FigmaEntry, type FigmaFrame } from "@/lib/figma";
import { upload } from "@/lib/r2";

const API = "https://api.figma.com/v1";
const EXPORTABLE = new Set(["FRAME", "COMPONENT", "COMPONENT_SET", "SECTION", "GROUP"]);

const { values: opts, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    project: { type: "string" },
    "per-page": { type: "string", default: "1" },
    max: { type: "string", default: "12" },
    nodes: { type: "string" },
    scale: { type: "string", default: "2" },
    force: { type: "boolean", default: false },
    "dry-run": { type: "boolean", default: false },
    out: { type: "string" },
  },
});
const MAX = Number(opts.max);
const PER_PAGE = Number(opts["per-page"]);
const NODES = opts.nodes?.split(",").map((s) => s.trim()).filter(Boolean);
const SCALE = Number(opts.scale);
const DRY = opts["dry-run"];

const token = process.env.FIGMA_TOKEN;
if (!token) fail("Missing FIGMA_TOKEN. Make one at figma.com → Settings → Security → Personal access tokens, then add it to .env.local.");

function fail(msg: string): never {
  console.error(msg);
  process.exit(1);
}

async function figma<T>(route: string, attempt = 0): Promise<T> {
  const res = await fetch(API + route, { headers: { "X-Figma-Token": token! } });
  if (res.status === 429 && attempt < 5) {
    const wait = Number(res.headers.get("retry-after") ?? 2 ** attempt * 5);
    console.log(`  rate limited, waiting ${wait}s`);
    await new Promise((r) => setTimeout(r, wait * 1000));
    return figma(route, attempt + 1);
  }
  if (!res.ok) throw new Error(`Figma ${res.status} on ${route}: ${await res.text()}`);
  return res.json() as Promise<T>;
}

// Accepts a bare key or any figma.com/file|design|proto|board/<key>/... URL.
function fileKey(input: string) {
  const m = input.match(/figma\.com\/(?:file|design|proto|board)\/([A-Za-z0-9]+)/);
  if (m) return m[1];
  if (/^[A-Za-z0-9]{10,}$/.test(input)) return input;
  fail(`Not a Figma file URL or key: ${input}`);
}

type Node = { id: string; name: string; type: string; visible?: boolean; children?: Node[] };
type FileRes = { name: string; lastModified: string; document: Node };

async function collectKeys(): Promise<string[]> {
  const keys = positionals.map(fileKey);
  if (opts.project) {
    const { files } = await figma<{ files: { key: string; name: string }[] }>(`/projects/${opts.project}/files`);
    console.log(`project ${opts.project}: ${files.length} files`);
    keys.push(...files.map((f) => f.key));
  }
  if (NODES && keys.length > 1) fail("--nodes works on one file at a time.");
  if (keys.length === 0) fail("Give at least one Figma URL/key, or --project <id>. See the top of scripts/figma-export.ts.");
  return [...new Set(keys)];
}

function pickFrames(doc: Node) {
  const picked: { node: Node; page: string }[] = [];
  for (const page of doc.children ?? []) {
    let fromPage = 0;
    for (const node of page.children ?? []) {
      if (fromPage >= PER_PAGE) break;
      if (node.visible === false || !EXPORTABLE.has(node.type)) continue;
      picked.push({ node, page: page.name });
      fromPage++;
      if (picked.length >= MAX) return picked;
    }
  }
  return picked;
}

// --nodes: find each id anywhere in the tree (needs the full-depth file).
function pickNodes(doc: Node, ids: string[]) {
  const found = new Map<string, { node: Node; page: string }>();
  const walk = (n: Node, page: string) => {
    if (ids.includes(n.id)) found.set(n.id, { node: n, page });
    n.children?.forEach((c) => walk(c, page));
  };
  for (const page of doc.children ?? []) walk(page, page.name);
  for (const id of ids) if (!found.has(id)) console.log(`  ! node ${id} not found in this file`);
  return ids.flatMap((id) => found.get(id) ?? []);
}

async function exportFile(key: string, prev: FigmaEntry | undefined): Promise<FigmaEntry | null> {
  const file = await figma<FileRes>(`/files/${key}${NODES ? "" : "?depth=2"}`);
  console.log(`\n${file.name}  (${key})`);

  if (prev && prev.lastModified === file.lastModified && !opts.force && !opts.out) {
    console.log("  unchanged since last export, skipping (--force to redo)");
    return prev;
  }

  const picked = NODES ? pickNodes(file.document, NODES) : pickFrames(file.document);
  if (picked.length === 0) {
    console.log("  no top-level frames found, skipping");
    return prev ?? null;
  }
  for (const p of picked) console.log(`  · ${p.page} / ${p.node.name}`);
  if (DRY) return prev ?? null;

  const ids = picked.map((p) => p.node.id).join(",");
  const { images, err } = await figma<{ images: Record<string, string | null>; err: string | null }>(
    `/images/${key}?ids=${encodeURIComponent(ids)}&format=png&scale=${SCALE}`,
  );
  if (err) throw new Error(`Figma render error for ${file.name}: ${err}`);

  const frames: FigmaFrame[] = [];
  for (const { node, page } of picked) {
    const url = images[node.id];
    if (!url) {
      console.log(`  ! Figma rendered nothing for "${node.name}" (empty frame?)`);
      continue;
    }
    const png = await fetch(url).then((r) => r.arrayBuffer());
    const name = `${node.id.replace(/[^A-Za-z0-9]/g, "-")}.png`;
    let src: string;
    if (opts.out) {
      const dir = path.join(opts.out, key);
      await mkdir(dir, { recursive: true });
      src = path.join(dir, name);
      await writeFile(src, Buffer.from(png));
    } else {
      src = await upload(`figma/${key}/${name}`, new File([png], name, { type: "image/png" }));
    }
    frames.push({ id: node.id, name: node.name, page, src });
    console.log(`  ✓ ${node.name}`);
  }

  return {
    key,
    name: file.name,
    figmaUrl: `https://www.figma.com/design/${key}`,
    lastModified: file.lastModified,
    frames,
    line: prev?.line ?? "",
    status: prev?.status ?? "backlog",
  };
}

const keys = await collectKeys();
const local = Boolean(opts.out);
const shelf = local || DRY ? [] : await getFigmaShelf();
const byKey = new Map(shelf.map((e) => [e.key, e]));

let failed = 0;
for (const key of keys) {
  try {
    const entry = await exportFile(key, byKey.get(key));
    if (entry) byKey.set(key, entry);
  } catch (e) {
    failed++;
    console.error(`  ✗ ${key}: ${(e as Error).message}`);
  }
}

if (DRY) console.log("\ndry run: nothing exported");
else if (local) console.log(`\nsaved to ${opts.out}`);
else {
  await writeFigmaShelf([...byKey.values()]);
  console.log(`\nfigma.json updated: ${byKey.size} files on the shelf`);
}
if (failed) {
  console.error(`${failed} file(s) failed`);
  process.exit(1);
}
