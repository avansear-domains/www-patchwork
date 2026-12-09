"use client";

// Editors for the content that isn't a work project: writings, travelogue markers and short links.
// Same look as the project editor; everything saves through the server actions in /cms/content-actions.
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { deleteLink, deleteWriting, saveLink, saveMarkers, saveWriting } from "@/app/cms/content-actions";
import type { ShortLink } from "@/lib/redirects";
import type { Marker } from "@/lib/travelogue";
import type { Writing } from "@/lib/writings";

const input = "w-full border-2 border-fg bg-bg px-2 py-1";
const btn = "inline-flex min-h-11 items-center border border-fg px-4 text-sm cursor-pointer disabled:opacity-50";
const primary = "inline-flex min-h-11 items-center bg-fg px-4 text-sm text-bg cursor-pointer disabled:opacity-50";

function Shell({ title, back, children }: { title: string; back: { href: string; label: string }; children: React.ReactNode }) {
  return (
    <main className="page flex max-w-4xl flex-col gap-6 pt-6 pb-16">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tighter">{title}</h1>
        <Link href={back.href} className={btn}>{back.label}</Link>
      </header>
      {children}
    </main>
  );
}

function useSave() {
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState<string | null>(null);
  const run = (fn: () => Promise<unknown>, ok = "saved") =>
    start(async () => {
      setMsg(null);
      try {
        await fn();
        setMsg(ok);
      } catch (e) {
        setMsg(e instanceof Error ? e.message : String(e));
      }
    });
  return { pending, msg, run, setMsg };
}

/* ---------- writings ---------- */

export function WritingEditor({ initial, all }: { initial: Writing | null; all: Pick<Writing, "slug" | "title" | "date">[] }) {
  const router = useRouter();
  const [w, setW] = useState<Writing>(initial ?? { slug: "", title: "", summary: "", date: new Date().toISOString().slice(0, 10), html: "" });
  const { pending, msg, run } = useSave();
  const set = (k: keyof Writing) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setW({ ...w, [k]: e.target.value });

  return (
    <Shell title={initial ? `edit: ${initial.title}` : "new writing"} back={initial ? { href: `/writings/${initial.slug}`, label: "back to the post" } : { href: "/writings", label: "all writings" }}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm sm:col-span-2">title<input className={input} value={w.title} onChange={set("title")} /></label>
        <label className="flex flex-col gap-1 text-sm">slug (the url)<input className={input} value={w.slug} onChange={set("slug")} placeholder="like-this" /></label>
        <label className="flex flex-col gap-1 text-sm">date<input type="date" className={input} value={w.date} onChange={set("date")} /></label>
        <label className="flex flex-col gap-1 text-sm sm:col-span-2">summary<textarea className={input} rows={2} value={w.summary} onChange={set("summary")} /></label>
        <label className="flex flex-col gap-1 text-sm sm:col-span-2">
          the post (html: &lt;br&gt;, &lt;a href=&quot;…&quot;&gt;, &lt;img src=&quot;…&quot;&gt; all work)
          <textarea className={`${input} font-mono text-sm`} rows={22} value={w.html} onChange={set("html")} />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button className={primary} disabled={pending} onClick={() => run(async () => { const slug = await saveWriting(initial?.slug ?? null, w); router.replace(`/cms/w/${slug}`); })}>
          {initial ? "save" : "publish"}
        </button>
        {initial && (
          <button className={btn} disabled={pending} onClick={() => confirm(`delete "${initial.title}"? this can't be undone.`) && run(async () => { await deleteWriting(initial.slug); router.push("/writings"); }, "deleted")}>
            delete
          </button>
        )}
        {msg && <span className="text-sm" role="status">{msg}</span>}
      </div>
      <details className="border-t border-fg/30 pt-4">
        <summary className="cursor-pointer text-sm">preview</summary>
        <article className="writing pt-6 text-[17px] leading-relaxed" dangerouslySetInnerHTML={{ __html: w.html }} />
      </details>
      <nav className="flex flex-col gap-2 border-t border-fg/30 pt-4 text-sm">
        <span className="opacity-70">other writings</span>
        <div className="flex flex-wrap gap-2">
          <Link href="/cms/w/new" className={btn}>+ new</Link>
          {all.map((p) => <Link key={p.slug} href={`/cms/w/${p.slug}`} className={btn}>{p.title}</Link>)}
        </div>
      </nav>
    </Shell>
  );
}

/* ---------- travelogue ---------- */

type Row = Partial<Marker> & { key: string };
let n = 0;
const rowKey = () => `r${++n}`;

// "64.1466, -21.9426" (pasted from google maps) → [lat, lng]
const splitCoords = (s: string) => {
  const m = s.match(/^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/);
  return m ? [m[1], m[2]] : null;
};

export function MarkerEditor({ initial }: { initial: Marker[] }) {
  const [rows, setRows] = useState<Row[]>(() => initial.map((m) => ({ ...m, key: m.id })));
  const [q, setQ] = useState("");
  const { pending, msg, run } = useSave();
  const upd = (key: string, patch: Partial<Row>) => setRows((r) => r.map((x) => (x.key === key ? { ...x, ...patch } : x)));
  const shown = rows.filter((r) => !q || String(r.marker_text).toLowerCase().includes(q.toLowerCase()));
  const visited = rows.filter((r) => r.marker_type !== "wishes").length;

  return (
    <Shell title="edit travelogue" back={{ href: "/travelogue", label: "back to the map" }}>
      <p className="text-sm opacity-80">
        {visited} visited, {rows.length - visited} wishes. paste &quot;lat, lng&quot; from google maps into the latitude box and it fills both. higher rank shows first when markers overlap.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <button className={btn} onClick={() => setRows((r) => [{ key: rowKey(), marker_type: "visited", marker_text: "", sort_rank: 0 }, ...r])}>+ add a place</button>
        <input className={`${input} max-w-xs`} placeholder="search" value={q} onChange={(e) => setQ(e.target.value)} />
        <button className={primary} disabled={pending} onClick={() => run(() => saveMarkers(rows.map((r) => { const m: Partial<Marker> & { key?: string } = { ...r }; delete m.key; return m; })))}>save all</button>
        {msg && <span className="text-sm" role="status">{msg}</span>}
      </div>
      <ul className="flex flex-col gap-3">
        {shown.map((r) => (
          <li key={r.key} className="grid grid-cols-2 gap-2 border border-fg/30 p-3 sm:grid-cols-[1fr_1fr_7rem_5rem_auto]">
            <input
              className={input}
              aria-label="latitude"
              placeholder="latitude"
              value={r.latitude ?? ""}
              onChange={(e) => {
                const both = splitCoords(e.target.value);
                upd(r.key, both ? { latitude: Number(both[0]), longitude: Number(both[1]) } : { latitude: e.target.value as unknown as number });
              }}
            />
            <input className={input} aria-label="longitude" placeholder="longitude" value={r.longitude ?? ""} onChange={(e) => upd(r.key, { longitude: e.target.value as unknown as number })} />
            <select className={input} aria-label="type" value={r.marker_type} onChange={(e) => upd(r.key, { marker_type: e.target.value as Marker["marker_type"] })}>
              <option value="visited">visited</option>
              <option value="wishes">wish</option>
            </select>
            <input className={input} aria-label="rank" type="number" value={r.sort_rank ?? 0} onChange={(e) => upd(r.key, { sort_rank: Number(e.target.value) })} />
            <button className={btn} onClick={() => setRows((x) => x.filter((y) => y.key !== r.key))} aria-label="remove">remove</button>
            <textarea className={`${input} col-span-2 sm:col-span-5`} rows={1} aria-label="note" placeholder="the note on the pin" value={r.marker_text ?? ""} onChange={(e) => upd(r.key, { marker_text: e.target.value })} />
          </li>
        ))}
      </ul>
    </Shell>
  );
}

/* ---------- short links ---------- */

export function LinksEditor({ initial, origin }: { initial: ShortLink[]; origin: string }) {
  const [links, setLinks] = useState(initial);
  const [slug, setSlug] = useState("");
  const [url, setUrl] = useState("");
  const { pending, msg, run } = useSave();
  const host = origin.replace(/^https?:\/\//, "");

  return (
    <Shell title="short links" back={{ href: "/cms", label: "cms" }}>
      <p className="text-sm opacity-80">{host}/&lt;slug&gt; sends people to the url. adding a slug that exists replaces its url.</p>
      <form
        className="grid gap-2 sm:grid-cols-[12rem_1fr_auto]"
        onSubmit={(e) => {
          e.preventDefault();
          run(async () => {
            const l = await saveLink({ slug, url });
            setLinks((x) => [l, ...x.filter((y) => y.slug !== l.slug)]);
            setSlug("");
            setUrl("");
          }, "added");
        }}
      >
        <input className={input} placeholder="slug" value={slug} onChange={(e) => setSlug(e.target.value)} aria-label="slug" />
        <input className={input} placeholder="https://…" value={url} onChange={(e) => setUrl(e.target.value)} aria-label="url" />
        <button className={primary} disabled={pending}>add</button>
      </form>
      {msg && <span className="text-sm" role="status">{msg}</span>}
      <ul className="flex flex-col divide-y divide-fg/20 border-y border-fg/20">
        {links.length === 0 && <li className="py-3 text-sm opacity-70">no short links yet</li>}
        {links.map((l) => (
          <li key={l.slug} className="flex flex-wrap items-center gap-3 py-3 text-sm">
            <button className="font-mono underline underline-offset-4 cursor-pointer" title="copy" onClick={() => navigator.clipboard.writeText(`${origin}/${l.slug}`)}>/{l.slug}</button>
            <span aria-hidden>→</span>
            <a href={l.url} target="_blank" rel="noreferrer" className="min-w-0 flex-1 truncate opacity-80">{l.url}</a>
            <button className={btn} disabled={pending} onClick={() => confirm(`delete /${l.slug}?`) && run(async () => { await deleteLink(l.slug); setLinks((x) => x.filter((y) => y.slug !== l.slug)); }, "deleted")}>delete</button>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
