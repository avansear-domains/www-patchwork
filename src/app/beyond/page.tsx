import type { Metadata } from "next";
import { Beyond } from "@/components/beyond";

export const metadata: Metadata = { title: "beyond · avan", description: "stuff i wanna include here over time" };

const cards = [
  { title: "writings", note: "poems, essays, thoughts", href: "/writings" },
  { title: "musix", note: "my fav songs :D", href: "/musix" },
  { title: "travelogue", note: "the map, made with arenarium maps", href: "/travelogue" },
  { title: "ze feed", note: "my life in a feed :>", href: "https://feed.avansear.com" },
];

export default function BeyondPage() {
  return (
    <main className="flex flex-col pt-6 pb-16">
      <header className="page flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tighter">beyond</h1>
        <p className="opacity-80">stuff i wanna include here over time</p>
      </header>
      <Beyond cards={cards} className="pt-8" />
    </main>
  );
}
