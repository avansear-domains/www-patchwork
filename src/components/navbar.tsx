import Link from "next/link";
import { ThemeSwitcher } from "@/components/theme-switcher";

export function Navbar() {
  return (
    <nav className="page flex items-center justify-between gap-4 py-4">
      <Link href="/" className="font-medium">
        avansear
      </Link>
      <div className="flex items-center gap-4 sm:gap-5">
        <Link href="/patchwork" className="text-sm">
          patchwork
        </Link>
        <Link href="/writings" className="text-sm">
          writings
        </Link>
        <ThemeSwitcher />
      </div>
    </nav>
  );
}
