import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page flex flex-col items-start gap-4 pt-6 pb-16">
      <h1 className="text-2xl font-semibold tracking-tighter">404 haha</h1>
      <p className="opacity-80">no u</p>
      <Link href="/" className="inline-flex min-h-11 items-center bg-fg px-4.5 text-sm text-bg">take me home</Link>
    </main>
  );
}
