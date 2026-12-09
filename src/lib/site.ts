// Site-wide facts used by metadata, the sitemap, rss, json-ld and the footer.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://avansear.com");

export const SITE_NAME = "avan";
export const SITE_DESCRIPTION = "avan's portfolio: product and ux design, research, games, writing and things i made.";

// The footer's links, in its order; /lost and the json-ld read this too, so change it here only.
// "tucked" links hide behind the footer's "slavery" toggle.
export type SiteLink = { label: string; href: string; tucked?: boolean; profile?: boolean };
export const SITE_LINKS: SiteLink[] = [
  { label: "instagram", href: "https://www.instagram.com/avansear/", profile: true },
  { label: "unsplash", href: "https://unsplash.com/@avansear", profile: true },
  { label: "github", href: "https://github.com/avansear/", profile: true },
  { label: "resume", href: "/resume.pdf", tucked: true },
  { label: "linkedin", href: "https://linkedin.com/in/avansear", tucked: true, profile: true },
];
// Profiles only (no resume): for json-ld sameAs and rel="me".
export const SOCIALS = SITE_LINKS.filter((l) => l.profile);
