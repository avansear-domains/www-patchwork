import Link from "next/link";
import { ThemeSwitcher } from "@/components/theme-switcher";

export function Navbar() {
  return (
    <nav className="page flex items-center justify-between py-4">
      <Link href="/" className="font-medium">
        avansear
      </Link>
      <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2">
        <Link href="/work" className="text-sm">
          work
        </Link>
        <Link href="/#index" className="text-sm">
          index
        </Link>
        <Link href="/#writings" className="text-sm">
          writings
        </Link>
        <Link href="/#musix" className="text-sm">
          musix
        </Link>
        <ThemeSwitcher />
      </div>
    </nav>
  );
}
