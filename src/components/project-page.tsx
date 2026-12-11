import Image from "next/image";
import type { Block, Img, Project } from "@/lib/project-types";
import { ButtonLink } from "@/components/button";

const mono = "font-mono text-xs opacity-80";
const body = "text-base leading-relaxed opacity-90";

// square: cropped to a square tile, so pictures of different shapes line up in a grid.
function Picture({ img, paper, maxH, square, className = "" }: { img: Img; paper?: boolean; maxH?: number; square?: boolean; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-sm border border-fg/25 ${square ? "aspect-square" : ""} ${paper ? "bg-white" : ""} ${className}`} style={maxH && !square ? { maxHeight: maxH } : undefined}>
      <Image src={img.src} width={img.w} height={img.h} alt={img.alt} className={`block w-full ${square ? "h-full object-cover" : "h-auto"}`} sizes="(max-width: 1152px) 100vw, 1152px" />
    </div>
  );
}

function Heading({ label, heading }: { label?: string; heading?: string }) {
  return (
    <>
      {label && <span className={mono}>{label}</span>}
      {heading && <h3 className="text-2xl font-semibold tracking-tight">{heading}</h3>}
    </>
  );
}

function Paras({ body: paras }: { body: string[] }) {
  return paras.map((p, i) => (
    <p key={i} className={body}>
      {p}
    </p>
  ));
}

const cols = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "grid-cols-2 md:grid-cols-4" } as const;

function BlockView({ b }: { b: Block }) {
  switch (b.kind) {
    case "section":
      return <h2 className="pt-6 text-sm font-medium">{b.title}</h2>;
    case "text":
      return (
        <div className="flex flex-col gap-2.5">
          <Heading label={b.label} heading={b.heading} />
          <Paras body={b.body} />
        </div>
      );
    case "split":
      return (
        <div className={`flex flex-col gap-10 md:items-start ${b.imgLeft ? "md:flex-row-reverse" : "md:flex-row"}`}>
          <div className="flex flex-1 flex-col gap-2.5">
            <Heading label={b.label} heading={b.heading} />
            <Paras body={b.body} />
          </div>
          <div className={`grid w-full shrink-0 gap-3 ${b.more?.length ? "grid-cols-2" : ""}`} style={{ maxWidth: b.imgW ?? 300 }}>
            {[b.img, ...(b.more ?? [])].map((im, i) => (
              <Picture key={`${im.src}-${i}`} img={im} paper={b.paper} maxH={b.maxH} square={!!b.more?.length} />
            ))}
          </div>
        </div>
      );
    case "image":
      return (
        <figure className="flex flex-col gap-3">
          <Picture img={b.img} paper={b.paper} maxH={b.maxH} />
          {b.caption && <figcaption className="text-sm opacity-80">{b.caption}</figcaption>}
        </figure>
      );
    case "gallery":
      return (
        <div className={`grid gap-6 ${cols[b.cols ?? 2]}`}>
          {b.items.map((it) => (
            <figure key={it.src} className="flex flex-col gap-3">
              <Picture img={it} paper={b.paper} />
              {(it.title || it.caption) && (
                <figcaption className="text-[15px] leading-relaxed opacity-90">
                  {it.title && <strong className="font-medium">{it.title} </strong>}
                  {it.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      );
    case "video":
      return (
        <figure className="flex flex-col gap-3">
          <div className="relative aspect-video w-full overflow-hidden">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${b.youtube}?rel=0`}
              title={b.caption ?? "video"}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
              allowFullScreen
              loading="lazy"
              className="absolute inset-0 h-full w-full"
            />
          </div>
          {b.caption && <figcaption className="text-sm opacity-80">{b.caption}</figcaption>}
        </figure>
      );
    case "quote":
      return (
        <blockquote className="border-l-2 border-fg py-1 pl-5 text-lg leading-relaxed opacity-90">
          {b.text}
          {b.by && <span className="mt-2 block text-sm opacity-80">{b.by}</span>}
        </blockquote>
      );
    case "list":
      return (
        <div className="flex flex-col gap-3">
          {b.heading && <h3 className="text-sm font-medium">{b.heading}</h3>}
          <ul className="list-disc pl-5 leading-loose opacity-90">
            {b.items.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      );
    case "cards":
      return (
        <div className="flex flex-col gap-5">
          {b.heading && <h3 className="text-sm font-medium">{b.heading}</h3>}
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {b.items.map(([t, text]) => (
              <div key={t} className="flex flex-col gap-2 border border-fg/30 p-5">
                <span className="font-medium">{t}</span>
                <span className="text-sm leading-relaxed opacity-90">{text}</span>
              </div>
            ))}
          </div>
        </div>
      );
  }
}

export function ProjectPage({ p }: { p: Project }) {
  return (
    <main className="page flex flex-col gap-14 pt-6 pb-16">
      <header className="flex flex-col gap-7">
        <div className="flex flex-col gap-3">
          <span className={mono}>
            {p.depth} · {p.type} · {p.year}
          </span>
          <h1 className="text-5xl leading-none font-semibold tracking-tighter">{p.title}</h1>
          <p className="text-lg leading-relaxed opacity-90">{p.line}</p>
        </div>
        {p.meta.length > 0 && (
          <dl className="grid grid-cols-2 gap-5 border-t border-fg/30 pt-5 text-sm md:grid-cols-4">
            {p.meta.map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1">
                <dt className="font-mono text-[11px] opacity-80">{k}</dt>
                <dd className="opacity-90">{v}</dd>
              </div>
            ))}
          </dl>
        )}
        {!p.hideCover && <Picture img={p.cover} />}
      </header>

      {p.blocks.map((b, i) => (
        <BlockView key={i} b={b} />
      ))}

      {p.locked && (
        <ButtonLink href={p.locked.href} variant="dashed" className="w-fit">
          <span aria-hidden>🔒</span> {p.locked.label}
        </ButtonLink>
      )}

      <section className="flex flex-col gap-10 border-t border-fg/30 pt-10 md:flex-row md:items-center">
        {p.outro && <p className="flex-1 text-xl leading-normal opacity-90">{p.outro}</p>}
        <div className="flex flex-wrap gap-3 text-sm">
          {p.links?.map((l) => (
            <ButtonLink key={l.href} href={l.href}>
              {l.label}
            </ButtonLink>
          ))}
          <ButtonLink href={p.unlisted ? "/archive" : "/patchwork"} variant="solid">
            {p.unlisted ? "the archive" : "all patchwork"}
          </ButtonLink>
        </div>
      </section>

      {p.thanks && <footer className="text-[13px] opacity-80">{p.thanks}</footer>}
    </main>
  );
}
