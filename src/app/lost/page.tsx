import type { Metadata } from "next";
import { SOCIALS } from "@/lib/site";

// The page the nfc stickers on avan's devices point to. Unlisted.
export const metadata: Metadata = { title: "found something of mine? · avan", description: "you found one of avan's devices", robots: { index: false, follow: false } };

export default function Lost() {
  return (
    <main className="page flex max-w-2xl flex-col gap-6 pt-6 pb-16 text-lg leading-relaxed">
      <h1 className="group text-2xl font-semibold tracking-tighter">
        i&apos;m avan<span className="opacity-0 transition-opacity duration-300 group-hover:opacity-100">sear (vishruth siddi)</span>
      </h1>
      <p>if you&apos;re seeing this page because you tapped on an nfc sticker on a random device you found, you&apos;re in the right place!</p>
      <p>i put nfc stickers on all my devices in case they ever get lost. please use the contact details below to get in touch with me. thank you so much for your help!</p>
      <p>in case you choose not to return this, then boooo :(</p>
      <ul className="flex flex-wrap gap-3 pt-2 text-sm">
        {SOCIALS.map((s) => (
          <li key={s.href}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center border border-fg px-4.5">
              {s.label} <span aria-hidden className="pl-2">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
