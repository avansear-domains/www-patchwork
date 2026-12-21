import { NextResponse, type NextRequest } from "next/server";
import { LINK_SLUG_RE, readLinks, type ShortLink } from "@/lib/redirects";
import { RESERVED } from "@/lib/reserved";

// Short links (avansear.com/<slug> → url) are answered here, before the cached /[slug] page.
// Redirecting from inside that ISR page broke on Vercel: its cache served the redirect back with
// the url doubled in one header ("location: <url>, <url>"), so browsers landed on a 404.
// The list is kept in memory for a minute so project pages don't each wait on R2.
let links: { at: number; list: ShortLink[] } | undefined;

export async function proxy(req: NextRequest) {
  const slug = req.nextUrl.pathname.slice(1).toLowerCase(); // saved slugs are lowercase; /Insta works too
  if (!LINK_SLUG_RE.test(slug)) return NextResponse.next();
  if (RESERVED.has(slug)) {
    // a site page typed with capitals (/Paprika-20th-Birthday) goes to its lowercase address
    if (req.nextUrl.pathname === `/${slug}`) return NextResponse.next();
    const url = req.nextUrl.clone();
    url.pathname = `/${slug}`;
    return NextResponse.redirect(url, 308);
  }
  if (!links || Date.now() - links.at > 60_000) links = { at: Date.now(), list: await readLinks() };
  const link = links.list.find((l) => l.slug === slug);
  if (!link) return NextResponse.next();
  const res = NextResponse.redirect(link.url, 307);
  res.headers.set("cache-control", "no-store");
  return res;
}

export const config = { matcher: "/:slug" };
