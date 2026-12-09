import { ButtonLink } from "@/components/button";

export default function NotFound() {
  return (
    <main className="page flex flex-col items-start gap-4 pt-6 pb-16">
      <h1 className="text-2xl font-semibold tracking-tighter">404 haha</h1>
      <p className="opacity-80">no u</p>
      <ButtonLink href="/" variant="solid">take me home</ButtonLink>
    </main>
  );
}
