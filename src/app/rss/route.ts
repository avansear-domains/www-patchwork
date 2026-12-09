import { SITE_URL } from "@/lib/site";
import { getWritings } from "@/lib/writings";

export const revalidate = 3600;

const esc = (s: string) => s.replace(/]]>/g, "]]]]><![CDATA[>");

export async function GET() {
  const posts = await getWritings();
  const items = posts
    .map(
      (p) => `    <item>
      <title><![CDATA[${esc(p.title)}]]></title>
      <link>${SITE_URL}/writings/${p.slug}</link>
      <guid isPermaLink="true">${SITE_URL}/writings/${p.slug}</guid>
      <description><![CDATA[${esc(p.summary || p.title)}]]></description>
      <content:encoded><![CDATA[${esc(p.html)}]]></content:encoded>
      <pubDate>${new Date(`${p.date}T00:00:00Z`).toUTCString()}</pubDate>
    </item>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>avan's writings</title>
    <link>${SITE_URL}/writings</link>
    <description>random stories by avan :D</description>
    <language>en-us</language>
    <lastBuildDate>${new Date(`${posts[0]?.date ?? "2025-01-01"}T00:00:00Z`).toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/rss" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
