// Server-only. Writings live on the old site (avansear.com, MDX in its repo); we read its RSS feed.
export type Writing = { slug: string; title: string; summary: string; date: string; url: string };

const FEED = "https://avansear.com/rss";
const cdata = (s: string) => s.replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/, "$1").trim();

export async function getWritings(): Promise<Writing[]> {
  try {
    const res = await fetch(FEED, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const xml = await res.text();
    return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item]) => {
      const tag = (t: string) => cdata(item.match(new RegExp(`<${t}>([\\s\\S]*?)</${t}>`))?.[1] ?? "");
      const url = tag("link");
      return { slug: url.split("/").pop() ?? url, title: tag("title"), summary: tag("description"), date: new Date(tag("pubDate")).toISOString(), url };
    });
  } catch {
    return [];
  }
}
