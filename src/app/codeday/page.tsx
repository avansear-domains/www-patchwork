import type { Metadata } from "next";
import { CodedayEmbed } from "@/components/codeday-embed";
import { CodedayStrip } from "@/components/codeday-strip";

// Easter egg: hold "avansear" in the navbar for 7 seconds, or click it 7 times. Not linked, not in the sitemap.
export const metadata: Metadata = { title: "psst · avan", robots: { index: false, follow: false } };

export default function Codeday() {
  return (
    <main className="easter fit-screen page flex min-h-0 flex-1 flex-col gap-6 py-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tighter">psst, you found it</h1>
        <p className="opacity-90">
          ankita and i drew these for codeday, and after their redesign they ended up living in the footer of codeday.org,
          with our names tucked in. below is their site right now, scrolled all the way down.{" "}
          <a href="https://www.codeday.org/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            go see it for real
          </a>
          .
        </p>
      </div>
      <CodedayStrip />
      <CodedayEmbed />
    </main>
  );
}
