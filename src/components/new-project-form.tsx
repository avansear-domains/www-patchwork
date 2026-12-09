"use client";

import { useState, useTransition } from "react";
import { createProject } from "@/app/cms/p/actions";
import { Button } from "@/components/button";

const input = "w-full border border-fg/60 bg-bg px-2 py-1.5";
const toSlug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export function NewProjectForm() {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [touched, setTouched] = useState(false); // stop following the title once the link is typed by hand
  const [msg, setMsg] = useState("");
  const [pending, start] = useTransition();

  return (
    <form
      className="flex flex-col gap-4"
      action={(form) =>
        start(async () => {
          setMsg("");
          try {
            await createProject(form);
          } catch (e) {
            const m = (e as Error).message;
            if (!m.includes("NEXT_REDIRECT")) setMsg(m);
            else throw e;
          }
        })
      }
    >
      <label className="flex flex-col gap-1">
        <span className="font-mono text-xs opacity-70">title</span>
        <input name="title" required className={input} value={title} onChange={(e) => { setTitle(e.target.value); if (!touched) setSlug(toSlug(e.target.value)); }} />
      </label>
      <label className="flex flex-col gap-1">
        <span className="font-mono text-xs opacity-70">link: avansear.com/{slug || "…"}</span>
        <input name="slug" required className={input} value={slug} onChange={(e) => { setTouched(true); setSlug(toSlug(e.target.value)); }} />
      </label>
      <div className="flex items-center gap-4">
        <Button type="submit" variant="solid" disabled={pending}>
          {pending ? "making it…" : "make it"}
        </Button>
        {msg && <span className="text-sm">{msg}</span>}
      </div>
    </form>
  );
}
