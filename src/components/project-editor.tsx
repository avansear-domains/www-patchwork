"use client";

// Edits one project page: every text field, every picture, and the order of the blocks.
// Saving writes the whole page to R2 (projects.json); "reset" goes back to the version in code.
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { resetProject, saveProject, uploadImage } from "@/app/cms/p/actions";
import { BLOCK_KINDS, PROJECT_TYPES, type Block, type Img, type Project } from "@/lib/project-types";
import { Button, buttonClass, inputClass } from "@/components/button";

const input = inputClass;
const btn = buttonClass();
const small = "font-mono text-[11px] opacity-80";

type Set<T> = (next: T) => void;

function Field({ label, value, onChange, area, rows = 3 }: { label: string; value: string; onChange: Set<string>; area?: boolean; rows?: number }) {
  return (
    <label className="flex flex-col gap-1">
      <span className={small}>{label}</span>
      {area ? (
        <textarea value={value} rows={rows} onChange={(e) => onChange(e.target.value)} className={`${input} leading-relaxed`} />
      ) : (
        <input value={value} onChange={(e) => onChange(e.target.value)} className={input} />
      )}
    </label>
  );
}

// Paragraphs: one textarea, a blank line between paragraphs.
function Paras({ value, onChange, label = "text (blank line = new paragraph)" }: { value: string[]; onChange: Set<string[]>; label?: string }) {
  const [text, setText] = useState(value.join("\n\n"));
  return (
    <Field
      label={label}
      area
      rows={Math.min(14, Math.max(3, Math.ceil(text.length / 90) + value.length))}
      value={text}
      onChange={(t) => {
        setText(t);
        onChange(t.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean));
      }}
    />
  );
}

function Lines({ label, value, onChange }: { label: string; value: string[]; onChange: Set<string[]> }) {
  const [text, setText] = useState(value.join("\n"));
  return (
    <Field
      label={label}
      area
      rows={Math.max(3, value.length + 1)}
      value={text}
      onChange={(t) => {
        setText(t);
        onChange(t.split("\n").map((s) => s.trim()).filter(Boolean));
      }}
    />
  );
}

function Pairs({ label, a, b, value, onChange }: { label: string; a: string; b: string; value: [string, string][]; onChange: Set<[string, string][]> }) {
  const set = (i: number, j: 0 | 1, v: string) => onChange(value.map((r, k) => (k === i ? ((j === 0 ? [v, r[1]] : [r[0], v]) as [string, string]) : r)));
  return (
    <div className="flex flex-col gap-2">
      <span className={small}>{label}</span>
      {value.map((r, i) => (
        <div key={i} className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto] gap-2">
          <input aria-label={a} placeholder={a} value={r[0]} onChange={(e) => set(i, 0, e.target.value)} className={input} />
          <input aria-label={b} placeholder={b} value={r[1]} onChange={(e) => set(i, 1, e.target.value)} className={input} />
          <button type="button" className={btn} aria-label="remove row" onClick={() => onChange(value.filter((_, k) => k !== i))}>
            ×
          </button>
        </div>
      ))}
      <button type="button" className={`${btn} w-fit`} onClick={() => onChange([...value, ["", ""]])}>
        + add
      </button>
    </div>
  );
}

async function send(slug: string, file: File): Promise<Img> {
  const bmp = await createImageBitmap(file);
  const fd = new FormData();
  fd.set("file", file);
  const src = await uploadImage(slug, fd);
  return { src, w: bmp.width, h: bmp.height, alt: file.name.replace(/\.[a-z0-9]+$/i, "").replace(/[-_]+/g, " ") };
}

function Picker({ slug, label, onPick }: { slug: string; label: string; onPick: Set<Img> }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  return (
    <label className={`${btn} relative w-fit ${busy ? "opacity-50" : ""}`}>
      {busy ? "uploading…" : label}
      <input
        type="file"
        accept="image/*"
        disabled={busy}
        className="absolute inset-0 cursor-pointer opacity-0"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          e.target.value = "";
          if (!f) return;
          setBusy(true);
          setErr("");
          try {
            onPick(await send(slug, f));
          } catch (x) {
            setErr((x as Error).message);
          } finally {
            setBusy(false);
          }
        }}
      />
      {err && <span className="absolute top-full left-0 mt-1 text-xs whitespace-nowrap">{err}</span>}
    </label>
  );
}

function ImageField({ slug, img, onChange, label = "picture" }: { slug: string; img: Img; onChange: Set<Img>; label?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <span className={small}>{label}</span>
      <div className="flex flex-wrap items-start gap-3">
        <Image src={img.src} width={img.w} height={img.h} alt="" unoptimized className="h-28 w-auto max-w-56 rounded-sm border border-fg/25 object-contain" />
        <div className="flex min-w-48 flex-1 flex-col gap-2">
          <Field label="alt text (describe it for screen readers)" value={img.alt} onChange={(alt) => onChange({ ...img, alt })} />
          <Picker slug={slug} label="replace picture" onPick={(n) => onChange({ ...n, alt: img.alt || n.alt })} />
        </div>
      </div>
    </div>
  );
}

function Opt({ label, value, onChange }: { label: string; value: boolean; onChange: Set<boolean> }) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} /> {label}
    </label>
  );
}

const blank = (kind: Block["kind"], cover: Img): Block => {
  switch (kind) {
    case "text": return { kind, heading: "", body: [""] };
    case "image": return { kind, img: cover };
    case "split": return { kind, heading: "", body: [""], img: cover, imgW: 360 };
    case "gallery": return { kind, cols: 2, items: [] };
    case "quote": return { kind, text: "" };
    case "list": return { kind, items: [] };
    case "cards": return { kind, items: [["", ""]] };
    case "video": return { kind, youtube: "" };
    case "section": return { kind, title: "" };
  }
};

function BlockFields({ slug, b, set }: { slug: string; b: Block; set: Set<Block> }) {
  switch (b.kind) {
    case "section":
      return <Field label="section title" value={b.title} onChange={(title) => set({ ...b, title })} />;
    case "text":
      return (
        <>
          <div className="grid gap-3 md:grid-cols-2">
            <Field label="small label (optional)" value={b.label ?? ""} onChange={(label) => set({ ...b, label: label || undefined })} />
            <Field label="heading (optional)" value={b.heading ?? ""} onChange={(heading) => set({ ...b, heading: heading || undefined })} />
          </div>
          <Paras value={b.body} onChange={(body) => set({ ...b, body })} />
        </>
      );
    case "split":
      return (
        <>
          <div className="grid gap-3 md:grid-cols-2">
            <Field label="small label (optional)" value={b.label ?? ""} onChange={(label) => set({ ...b, label: label || undefined })} />
            <Field label="heading (optional)" value={b.heading ?? ""} onChange={(heading) => set({ ...b, heading: heading || undefined })} />
          </div>
          <Paras value={b.body} onChange={(body) => set({ ...b, body })} />
          <ImageField slug={slug} img={b.img} onChange={(img) => set({ ...b, img })} />
          <div className="flex flex-col gap-1">
            <span className={small}>picture side (on phones it always sits under the text)</span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="picture side">
              <Button variant={b.imgLeft ? "solid" : "outline"} aria-pressed={!!b.imgLeft} onClick={() => set({ ...b, imgLeft: true })}>
                left
              </Button>
              <Button variant={b.imgLeft ? "outline" : "solid"} aria-pressed={!b.imgLeft} onClick={() => set({ ...b, imgLeft: undefined })}>
                right
              </Button>
            </div>
          </div>
          <div className="flex flex-wrap items-end gap-4">
            <Field label="picture width (px)" value={String(b.imgW ?? 300)} onChange={(v) => set({ ...b, imgW: Number(v) || undefined })} />
            <Opt label="white paper behind it" value={!!b.paper} onChange={(paper) => set({ ...b, paper: paper || undefined })} />
          </div>
        </>
      );
    case "image":
      return (
        <>
          <ImageField slug={slug} img={b.img} onChange={(img) => set({ ...b, img })} />
          <Field label="caption (optional)" value={b.caption ?? ""} onChange={(caption) => set({ ...b, caption: caption || undefined })} />
          <div className="flex flex-wrap items-end gap-4">
            <Field label="max height in px (optional)" value={b.maxH ? String(b.maxH) : ""} onChange={(v) => set({ ...b, maxH: Number(v) || undefined })} />
            <Opt label="white paper behind it" value={!!b.paper} onChange={(paper) => set({ ...b, paper: paper || undefined })} />
          </div>
        </>
      );
    case "gallery": {
      const items = b.items;
      const setItems = (next: typeof items) => set({ ...b, items: next });
      const move = (i: number, d: number) => {
        const j = i + d;
        if (j < 0 || j >= items.length) return;
        const n = [...items];
        [n[i], n[j]] = [n[j], n[i]];
        setItems(n);
      };
      return (
        <>
          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-sm">
              columns
              <select value={b.cols ?? 2} onChange={(e) => set({ ...b, cols: Number(e.target.value) as 2 | 3 | 4 })} className={`${input} w-auto`}>
                {[2, 3, 4].map((n) => <option key={n}>{n}</option>)}
              </select>
            </label>
            <Opt label="white paper behind them" value={!!b.paper} onChange={(paper) => set({ ...b, paper: paper || undefined })} />
          </div>
          {items.map((it, i) => (
            <div key={`${it.src}-${i}`} className="flex flex-col gap-2 border-t border-fg/30 pt-3">
              <ImageField slug={slug} label={`picture ${i + 1}`} img={it} onChange={(n) => setItems(items.map((x, k) => (k === i ? { ...x, ...n } : x)))} />
              <div className="grid gap-3 md:grid-cols-[1fr_2fr]">
                <Field label="bold title (optional)" value={it.title ?? ""} onChange={(title) => setItems(items.map((x, k) => (k === i ? { ...x, title: title || undefined } : x)))} />
                <Field label="caption (optional)" value={it.caption ?? ""} onChange={(caption) => setItems(items.map((x, k) => (k === i ? { ...x, caption: caption || undefined } : x)))} />
              </div>
              <div className="flex gap-2">
                <button type="button" className={btn} disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
                <button type="button" className={btn} disabled={i === items.length - 1} onClick={() => move(i, 1)}>↓</button>
                <button type="button" className={btn} onClick={() => setItems(items.filter((_, k) => k !== i))}>remove picture</button>
              </div>
            </div>
          ))}
          <Picker slug={slug} label="+ add picture" onPick={(n) => setItems([...items, n])} />
        </>
      );
    }
    case "video":
      return (
        <>
          <Field
            label="youtube link or id"
            value={b.youtube}
            onChange={(v) => set({ ...b, youtube: v.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/)?.[1] ?? v.trim() })}
          />
          <Field label="caption (optional)" value={b.caption ?? ""} onChange={(caption) => set({ ...b, caption: caption || undefined })} />
        </>
      );
    case "quote":
      return (
        <>
          <Field label="quote" area value={b.text} onChange={(text) => set({ ...b, text })} />
          <Field label="who said it (optional)" value={b.by ?? ""} onChange={(by) => set({ ...b, by: by || undefined })} />
        </>
      );
    case "list":
      return (
        <>
          <Field label="heading (optional)" value={b.heading ?? ""} onChange={(heading) => set({ ...b, heading: heading || undefined })} />
          <Lines label="items (one per line)" value={b.items} onChange={(items) => set({ ...b, items })} />
        </>
      );
    case "cards":
      return (
        <>
          <Field label="heading (optional)" value={b.heading ?? ""} onChange={(heading) => set({ ...b, heading: heading || undefined })} />
          <Pairs label="cards" a="title" b="text" value={b.items} onChange={(items) => set({ ...b, items })} />
        </>
      );
  }
}

export function ProjectEditor({ initial, edited: wasEdited, madeHere = false }: { initial: Project; edited: boolean; madeHere?: boolean }) {
  const router = useRouter();
  const [p, setP] = useState(initial);
  const [rev, setRev] = useState(0); // bumps to remount fields after a reset
  const [edited, setEdited] = useState(wasEdited);
  const [dirty, setDirty] = useState(false);
  const [msg, setMsg] = useState("");
  const [pending, start] = useTransition();
  const [adding, setAdding] = useState<Block["kind"]>("text");
  const [gen, setGen] = useState(0); // remounts block fields after a move or delete, so their text boxes follow

  const up = (patch: Partial<Project>) => {
    setP((x) => ({ ...x, ...patch }));
    setDirty(true);
    setMsg("");
  };
  const setBlock = (i: number, b: Block) => up({ blocks: p.blocks.map((x, k) => (k === i ? b : x)) });
  const moveBlock = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= p.blocks.length) return;
    const n = [...p.blocks];
    [n[i], n[j]] = [n[j], n[i]];
    up({ blocks: n });
    setGen((g) => g + 1);
  };

  const save = () =>
    start(async () => {
      try {
        await saveProject(p.slug, p);
        setDirty(false);
        setEdited(true);
        setMsg("saved. the page is updated.");
      } catch (e) {
        setMsg(`couldn't save: ${(e as Error).message}`);
      }
    });
  const reset = () => {
    if (madeHere) {
      if (!confirm(`delete /${p.slug} for good? this can't be undone.`)) return;
      start(async () => {
        await resetProject(p.slug);
        router.push("/patchwork");
      });
      return;
    }
    if (!confirm("throw away all edits to this page and go back to the original?")) return;
    start(async () => {
      const orig = await resetProject(p.slug);
      if (orig) setP(orig);
      setRev((r) => r + 1);
      setDirty(false);
      setEdited(false);
      setMsg("back to the original.");
    });
  };

  return (
    <main key={rev} className="page flex flex-col gap-8 pt-6 pb-32">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className={small}>editing /{p.slug}{edited ? " · has saved edits" : ""}</span>
          <h1 className="text-3xl font-semibold tracking-tighter">{p.title || "untitled"}</h1>
        </div>
        <Link href={`/${p.slug}`} className="text-sm underline underline-offset-4">← back to the page</Link>
      </div>

      <section className="flex flex-col gap-4 border-t border-fg/30 pt-6">
        <h2 className="text-sm font-medium">the basics</h2>
        <div className="grid gap-3 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <Field label="title" value={p.title} onChange={(title) => up({ title })} />
          <Field label="year" value={String(p.year)} onChange={(v) => up({ year: Number(v) || p.year })} />
          <label className="flex flex-col gap-1">
            <span className={small}>type</span>
            <select value={p.type} onChange={(e) => up({ type: e.target.value as Project["type"] })} className={input}>
              {PROJECT_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className={small}>depth</span>
            <select value={p.depth} onChange={(e) => up({ depth: e.target.value as Project["depth"] })} className={input}>
              <option>case study</option>
              <option>shelf</option>
            </select>
          </label>
        </div>
        <div className="flex flex-col gap-1">
          <span className={small}>where it&apos;s listed</span>
          <div className="flex flex-wrap gap-2" role="group" aria-label="where it's listed">
            <Button variant={p.unlisted ? "outline" : "solid"} aria-pressed={!p.unlisted} onClick={() => up({ unlisted: undefined })}>
              patchwork
            </Button>
            <Button variant={p.unlisted ? "solid" : "outline"} aria-pressed={!!p.unlisted} onClick={() => up({ unlisted: true })}>
              archive
            </Button>
          </div>
          <span className={small}>archive: only on /archive, left out of the sitemap and search engines. the page still opens by its link.</span>
        </div>
        <Field label="the one sentence (shows in the index and under the title)" area rows={2} value={p.line} onChange={(line) => up({ line })} />
        <ImageField slug={p.slug} label="cover picture" img={p.cover} onChange={(cover) => up({ cover })} />
        <div className="flex flex-col gap-1">
          <span className={small}>cover on the page</span>
          <div className="flex flex-wrap gap-2" role="group" aria-label="cover on the page">
            <Button variant={p.hideCover ? "outline" : "solid"} aria-pressed={!p.hideCover} onClick={() => up({ hideCover: undefined })}>
              show it
            </Button>
            <Button variant={p.hideCover ? "solid" : "outline"} aria-pressed={!!p.hideCover} onClick={() => up({ hideCover: true })}>
              hide it
            </Button>
          </div>
          <span className={small}>hidden: the page starts at your blocks. the cover is still the picture in the lists and in link previews.</span>
        </div>
        <Pairs label="details row (like class, team, tools)" a="label" b="value" value={p.meta} onChange={(meta) => up({ meta })} />
      </section>

      <section className="flex flex-col gap-4 border-t border-fg/30 pt-6">
        <h2 className="text-sm font-medium">the page, top to bottom</h2>
        {p.blocks.map((b, i) => (
          <div key={`${gen}-${i}`} className="flex flex-col gap-3 rounded-sm border border-fg/30 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs">{i + 1}. {b.kind}</span>
              <div className="flex gap-2">
                <button type="button" className={btn} disabled={i === 0} aria-label="move up" onClick={() => moveBlock(i, -1)}>↑</button>
                <button type="button" className={btn} disabled={i === p.blocks.length - 1} aria-label="move down" onClick={() => moveBlock(i, 1)}>↓</button>
                <button type="button" className={btn} onClick={() => {
                    if (!confirm(`delete this ${b.kind} block?`)) return;
                    up({ blocks: p.blocks.filter((_, k) => k !== i) });
                    setGen((g) => g + 1);
                  }}>delete</button>
              </div>
            </div>
            <BlockFields slug={p.slug} b={b} set={(nb) => setBlock(i, nb)} />
          </div>
        ))}
        <div className="flex flex-wrap items-center gap-2">
          <select value={adding} onChange={(e) => setAdding(e.target.value as Block["kind"])} className={`${input} w-auto`} aria-label="block type">
            {BLOCK_KINDS.map((k) => <option key={k}>{k}</option>)}
          </select>
          <button type="button" className={btn} onClick={() => up({ blocks: [...p.blocks, blank(adding, p.cover)] })}>+ add block</button>
        </div>
      </section>

      <section className="flex flex-col gap-4 border-t border-fg/30 pt-6">
        <h2 className="text-sm font-medium">the end of the page</h2>
        <Field label="closing line (optional)" area rows={2} value={p.outro ?? ""} onChange={(outro) => up({ outro: outro || undefined })} />
        <Pairs
          label="link buttons"
          a="label"
          b="url"
          value={(p.links ?? []).map((l) => [l.label, l.href] as [string, string])}
          onChange={(rows) => up({ links: rows.length ? rows.map(([label, href]) => ({ label, href })) : undefined })}
        />
        <Field label="thanks line (optional)" value={p.thanks ?? ""} onChange={(thanks) => up({ thanks: thanks || undefined })} />
      </section>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-fg/30 bg-bg/95 backdrop-blur">
        <div className="page flex flex-wrap items-center gap-3 py-3">
          <button type="button" onClick={save} disabled={pending || !dirty} className={buttonClass({ variant: "solid" })}>
            {pending ? "saving…" : "save"}
          </button>
          {edited && (
            <button type="button" onClick={reset} disabled={pending} className={btn}>
              {madeHere ? "delete this project" : "reset to original"}
            </button>
          )}
          <span className="text-sm opacity-90" role="status">{msg || (dirty ? "unsaved changes" : "")}</span>
        </div>
      </div>
    </main>
  );
}
