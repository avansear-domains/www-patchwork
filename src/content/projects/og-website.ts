import { img, type Project } from "@/lib/project-types";

export const ogWebsite: Project = {
  slug: "og-website",
  title: "og website lol",
  year: 2025,
  type: "design",
  depth: "shelf",
  unlisted: true,
  line: "everything and anything about avan: my first portfolio, built on a vercel template and changed one bit at a time.",
  cover: img("og-website", "cover.webp", 960, 600, "the old site's home page: a nav, theme circles and one line about me"),
  meta: [
    ["made with", "next.js, a vercel starter template"],
    ["year", "2025"],
  ],
  blocks: [
    {
      kind: "text",
      body: [
        "i hate minimalism but like i still needed a working portfolio for people to access. something is better than nothing yall, so i made this.",
        "i started using a vercel portfolio template and changed stuff one by one. you can do this shi aswell, jus open the vercel starter link below.",
        "if you wanna look at how exactly i did this, it's all on my github :)",
        "have fun building :D",
      ],
    },
  ],
  links: [
    { label: "visit the og website", href: "https://old.avansear.com" },
    { label: "the code on github", href: "https://github.com/avansear/www-avansear" },
    { label: "the vercel starter", href: "https://vercel.com/templates/portfolio/portfolio-starter-kit" },
  ],
};
