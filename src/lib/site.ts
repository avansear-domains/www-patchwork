// Site-wide facts used by metadata, the sitemap, rss, json-ld and the footer.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://avansear.com");

export const SITE_NAME = "avan";

// Birthday, so the age in the tagline never goes stale. Pages that show it refresh at least hourly.
export const BIRTHDAY = { year: 2005, month: 7, day: 29 };

export function age(now = new Date()) {
  const y = now.getUTCFullYear() - BIRTHDAY.year;
  const m = now.getUTCMonth() + 1;
  const hadBirthday = m > BIRTHDAY.month || (m === BIRTHDAY.month && now.getUTCDate() >= BIRTHDAY.day);
  return hadBirthday ? y : y - 1;
}

// The one-line intro on the home page; use this anywhere the age is mentioned.
export const tagline = () => `high functioning insomniac. ${age()} y/o weirdo who does things based on instincts and intuition.`;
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
