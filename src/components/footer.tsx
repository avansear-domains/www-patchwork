import Link from "next/link";
import { SOCIALS } from "@/lib/site";

export function Footer() {
  return (
    <footer className="page flex flex-wrap items-center gap-x-5 gap-y-2 py-16 text-sm">
      {SOCIALS.map((s) => (
        <a key={s.href} href={s.href} rel="noopener noreferrer me" target="_blank" className="underline underline-offset-4">
          {s.label} <span aria-hidden>↗</span>
        </a>
      ))}
      <a href="/resume.pdf" target="_blank" className="underline underline-offset-4">
        resume <span aria-hidden>↗</span>
      </a>
      <Link href="/rss" prefetch={false} className="underline underline-offset-4">
        rss
      </Link>
    </footer>
  );
}
