import { notFound, redirect } from "next/navigation";
import { cmsEnabled, isAuthed } from "@/lib/auth";
import { login } from "./actions";
import { Button } from "@/components/button";

export const dynamic = "force-dynamic";

export default async function LoginPage({ searchParams }: PageProps<"/cms/login">) {
  if (!cmsEnabled()) notFound();
  const { error, next } = await searchParams;
  const to = typeof next === "string" && /^\/cms(\/[a-z0-9/_-]*)?$/.test(next) ? next : "/cms";
  if (await isAuthed()) redirect(to);

  return (
    <main className="page flex flex-col gap-4 py-6">
      <h1 className="text-2xl font-semibold">cms</h1>
      <form action={login} className="flex flex-col gap-3">
        <input type="hidden" name="next" value={to} />
        <input
          name="key"
          type="password"
          autoComplete="current-password"
          placeholder="key"
          required
          autoFocus
          className="w-full border-2 border-fg bg-bg px-2 py-1"
        />
        {error && <span className="text-sm">wrong key</span>}
        <Button type="submit" variant="solid">
          enter
        </Button>
      </form>
    </main>
  );
}
