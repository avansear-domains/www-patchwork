// Site-wide facts used by metadata, the sitemap, rss, json-ld and the footer.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://avansear.com");

export const SITE_NAME = "avan";
export const SITE_DESCRIPTION = "avan's portfolio: product and ux design, research, games, writing and things i made.";

export const SOCIALS = [
  { label: "github", href: "https://github.com/avansear/" },
  { label: "linkedin", href: "https://linkedin.com/in/avansear" },
  { label: "unsplash", href: "https://unsplash.com/@avansear" },
  { label: "instagram", href: "https://www.instagram.com/avansear/" },
];
