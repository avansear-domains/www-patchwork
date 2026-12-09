"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { defaultTheme, themes, THEME_KEY } from "@/lib/themes";

const listeners = new Set<() => void>();

// Also watches the attribute itself, so a device light/dark switch (before any pick) updates the circles.
function subscribe(cb: () => void) {
  listeners.add(cb);
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => {
    listeners.delete(cb);
    mo.disconnect();
  };
}

function getSnapshot() {
  return document.documentElement.getAttribute("data-theme") ?? defaultTheme;
}

function setTheme(name: string) {
  document.documentElement.setAttribute("data-theme", name);
  try {
    localStorage.setItem(THEME_KEY, name);
  } catch {}
  listeners.forEach((cb) => cb());
}

type Theme = (typeof themes)[number];

function Swatch({ t, label, ...rest }: { t: Theme; label: string } & React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className="size-5 shrink-0 cursor-pointer rounded-full border-2 transition-opacity hover:opacity-80"
      style={{ backgroundColor: t.bg, borderColor: t.fg }}
      {...rest}
    />
  );
}

// Wide screens: every theme in a row. Narrow screens (like the old site): just the current theme;
// tapping it drops the others down underneath it.
export function ThemeSwitcher() {
  const active = useSyncExternalStore(subscribe, getSnapshot, () => defaultTheme);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = themes.find((t) => t.name === active) ?? themes[0];

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  const pick = (name: string) => {
    setTheme(name);
    setOpen(false);
  };

  return (
    <>
      <div className="hidden flex-row-reverse items-center gap-2 sm:flex">
        {themes.map((t) => (
          <Swatch key={t.name} t={t} label={`${t.name} theme`} aria-pressed={active === t.name} onClick={() => pick(t.name)} />
        ))}
      </div>
      <div ref={ref} className="relative flex items-center sm:hidden">
        <Swatch t={current} label={`theme: ${current.name}. change theme`} aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((o) => !o)} />
        {open && (
          <div className="absolute top-full right-0 z-50 mt-2 flex flex-col gap-2">
            {themes
              .filter((t) => t.name !== current.name)
              .map((t) => (
                <Swatch key={t.name} t={t} label={`${t.name} theme`} onClick={() => pick(t.name)} />
              ))}
          </div>
        )}
      </div>
    </>
  );
}
