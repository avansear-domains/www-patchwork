import Link from "next/link";
import { Button, ButtonLink } from "@/components/button";
import { logout } from "@/app/cms/login/actions";

// Shared layout for the admin hub and its list pages: a title, a back link, rows that each open an editor.
export type AdminRow = { href: string; title: string; note?: string; meta?: string };

export function AdminPage({ title, intro, back = true, action, sections }: { title: string; intro?: string; back?: boolean; action?: React.ReactNode; sections: { heading?: string; rows: AdminRow[] }[] }) {
  return (
    <main className="page flex flex-col gap-6 pt-6 pb-16">
      <header className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold tracking-tighter">{title}</h1>
          {intro && <p className="opacity-80">{intro}</p>}
        </div>
        <div className="flex shrink-0 gap-2">
          {action}
          {back ? (
            <ButtonLink href="/cms">all admin pages</ButtonLink>
          ) : (
            <form action={logout}>
              <Button type="submit">sign out</Button>
            </form>
          )}
        </div>
      </header>
      {sections.map((s, i) => (
        <section key={i} className="flex flex-col gap-3">
          {s.heading && <h2 className="text-sm font-medium">{s.heading}</h2>}
          <ul className="flex flex-col border-t border-fg/30">
            {s.rows.map((r) => (
              <li key={r.href} className="border-b border-fg/30">
                <Link href={r.href} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-2 py-3 hover:bg-fg/5">
                  <span className="flex flex-col gap-1">
                    <span className="font-medium">{r.title}</span>
                    {r.note && <span className="text-sm leading-snug opacity-80">{r.note}</span>}
                  </span>
                  <span className="font-mono text-xs opacity-70">{r.meta ?? "edit →"}</span>
                </Link>
              </li>
            ))}
            {s.rows.length === 0 && <li className="px-2 py-3 text-sm opacity-70">nothing here yet.</li>}
          </ul>
        </section>
      ))}
    </main>
  );
}
