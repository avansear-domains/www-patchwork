import type { Metadata } from "next";
import { CodedayEmbed } from "@/components/codeday-embed";

// Easter egg: hold "avansear" in the navbar for 7 seconds, or click it 7 times. Not linked, not in the sitemap.
export const metadata: Metadata = { title: "psst · avan", robots: { index: false, follow: false } };

export default function Codeday() {
  return (
    <main className="fit-screen page flex min-h-0 flex-1 flex-col gap-6 pt-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tighter">psst, you found it</h1>
        <p className="opacity-90">
          this is codeday.org right now, scrolled all the way down. the illustrations in their footer are ones ankita and i
          drew for codeday, and after their redesign they ended up living down there, with our names tucked in.{" "}
          <a href="https://www.codeday.org/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            go see it for real
          </a>
          .
        </p>
      </div>
      <CodedayEmbed />
    </main>
  );
}
