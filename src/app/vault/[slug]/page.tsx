import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { vaultOpen } from "@/lib/vault";
import { getLocked } from "@/lib/vault-store";
import { getProject } from "@/lib/projects";
import { unlock } from "../actions";
import { Button, ButtonLink } from "@/components/button";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "locked · avan", robots: { index: false, follow: false } };

export default async function Vault({ params, searchParams }: PageProps<"/vault/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project?.locked || !process.env.AVAN_KEY) notFound();
  const { error } = await searchParams;

  if (!(await vaultOpen())) {
    return (
      <main className="page flex flex-col gap-4 py-10">
        <h1 className="text-2xl font-semibold tracking-tighter">{project.locked.label}</h1>
        <p className="opacity-80">this part is private. enter the key to read it.</p>
        <form action={unlock} className="flex flex-col gap-3">
          <input type="hidden" name="slug" value={slug} />
          <label className="flex flex-col gap-1 text-sm">
            key
            <input name="key" type="password" autoComplete="current-password" required autoFocus className="w-full border-2 border-fg bg-bg px-2 py-2" />
          </label>
          {error && <span className="text-sm">wrong key</span>}
          <Button type="submit" variant="solid">
            unlock
          </Button>
        </form>
        <ButtonLink href={`/${slug}`} className="w-fit">
          ← back to the project
        </ButtonLink>
      </main>
    );
  }

  const entry = await getLocked(slug);
  if (!entry) notFound();

  return (
    <main className="page flex flex-col gap-10 pt-6 pb-16">
      <div className="flex flex-col gap-3">
        <span className="font-mono text-xs opacity-70">private</span>
        <h1 className="text-4xl font-semibold tracking-tighter">{entry.title}</h1>
        {entry.intro && <p className="text-lg leading-relaxed opacity-90">{entry.intro}</p>}
      </div>
      {entry.letters.map((l, i) => (
        <article key={i} className="flex flex-col gap-3 border-t border-fg/30 pt-6">
          <div className="flex flex-wrap justify-between gap-2 font-mono text-xs opacity-70">
            <span>{l.from}</span>
            <span>{l.date}</span>
          </div>
          {l.subject && <h2 className="font-medium">{l.subject}</h2>}
          {l.body.map((p, j) => (
            <p key={j} className="leading-relaxed whitespace-pre-line opacity-90">
              {p}
            </p>
          ))}
        </article>
      ))}
      <Link href={`/${slug}`} className="text-sm underline underline-offset-4">
        ← back to the project
      </Link>
    </main>
  );
}
