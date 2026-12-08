import Link from "next/link";
import { ThemeSwitcher } from "@/components/theme-switcher";

export function Navbar() {
  return (
    <nav className="page flex items-center justify-between py-4">
      <Link href="/" className="font-medium">
        avansear
      </Link>
      <div className="flex items-center gap-5">
        <Link href="/work" className="text-sm">
          work
        </Link>
        <Link href="/#index" className="text-sm">
          index
        </Link>
        <ThemeSwitcher />
      </div>
    </nav>
  );
}
