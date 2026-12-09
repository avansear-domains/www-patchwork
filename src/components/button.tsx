// The site's one set of buttons. Every clickable box (links that look like buttons too) uses these,
// so they share a height, padding, border and hover.
//   solid    the main action on a screen ("all work", "save")
//   outline  everything else ("amazon", "delete", older/newer)
//   dashed   owner-only or special actions (edit ✎, locked 🔒, + new)
// icon: a square button holding a single glyph.
import Link from "next/link";
import type { ComponentProps } from "react";

export type ButtonVariant = "solid" | "outline" | "dashed";

const VARIANTS: Record<ButtonVariant, string> = {
  solid: "border border-fg bg-fg text-bg",
  outline: "border border-fg",
  dashed: "border border-dashed border-fg",
};

export function buttonClass({ variant = "outline", icon = false, className = "" }: { variant?: ButtonVariant; icon?: boolean; className?: string } = {}) {
  return [
    "inline-flex min-h-11 shrink-0 items-center justify-center gap-2 text-sm leading-tight transition-opacity",
    "cursor-pointer hover:opacity-75 disabled:cursor-default disabled:opacity-40",
    icon ? "size-11" : "max-w-full px-4.5",
    VARIANTS[variant],
    className,
  ].join(" ");
}

type Style = { variant?: ButtonVariant; icon?: boolean };

export function Button({ variant, icon, className, type = "button", ...rest }: ComponentProps<"button"> & Style) {
  return <button type={type} className={buttonClass({ variant, icon, className })} {...rest} />;
}

/** A link styled as a button. Absolute urls open in a new tab. */
export function ButtonLink({ variant, icon, className, href, ...rest }: Omit<ComponentProps<typeof Link>, "href"> & Style & { href: string }) {
  const cls = buttonClass({ variant, icon, className });
  if (/^https?:\/\//.test(href)) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...(rest as ComponentProps<"a">)} />;
  return <Link href={href} className={cls} {...rest} />;
}

/** The dashed ✎ square that takes the owner to a page's editor. */
export function EditButton({ href, label = "edit this page" }: { href: string; label?: string }) {
  return (
    <ButtonLink href={href} variant="dashed" icon aria-label={label} title={label}>
      <span aria-hidden>✎</span>
    </ButtonLink>
  );
}

/** Small rounded toggle used for filters. */
export function Chip({ className = "", ...rest }: ComponentProps<"button">) {
  return (
    <button
      type="button"
      className={`min-h-8 cursor-pointer rounded-full border border-fg px-3 text-[13px] transition-opacity hover:opacity-75 aria-pressed:bg-fg aria-pressed:text-bg aria-pressed:hover:opacity-100 ${className}`}
      {...rest}
    />
  );
}
