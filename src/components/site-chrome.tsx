"use client";

// Hides site-wide pieces on pages that don't want them: /codeday (its own little world) has no navbar or
// footer, and the /cms editors have no footer.
import { usePathname } from "next/navigation";

const HIDE = {
  navbar: (p: string) => p === "/codeday",
  footer: (p: string) => p === "/codeday" || p === "/cms" || p.startsWith("/cms/"),
};

export function SiteChrome({ part, children }: { part: keyof typeof HIDE; children: React.ReactNode }) {
  return HIDE[part](usePathname()) ? null : <>{children}</>;
}
