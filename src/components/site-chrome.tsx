"use client";

// Hides the navbar and footer on pages that are their own little world (the /codeday easter egg).
import { usePathname } from "next/navigation";

const BARE = ["/codeday"];

export function SiteChrome({ children }: { children: React.ReactNode }) {
  return BARE.includes(usePathname()) ? null : <>{children}</>;
}
