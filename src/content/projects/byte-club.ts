import { img, type Project } from "@/lib/project-types";

const i = (file: string, w: number, h: number, alt: string) => img("byte-club", file, w, h, alt);

export const byteClub: Project = {
  slug: "byte-club",
  title: "byte club",
  year: 2026,
  type: "product",
  depth: "shelf",
  line: "a builders' club for lucknow: cohorts that solve real problems for non-profits and local vendors. i made the brand and the site.",
  cover: i("logo.webp", 960, 550, "byteclub wordmark on rainbow rings"),
  meta: [
    ["type", "brand + landing page"],
    ["where", "lucknow"],
    ["tools", "figma"],
  ],
  blocks: [
    {
      kind: "split",
      heading: "meet people, build projects, create communities",
      body: [
        "we were tired of tech clubs with no real, applied experience. byte club teams up with non-profits and local vendors in lucknow and gives you the chance to solve their problems. it's your way to give back to the city that built you.",
        "the look is loud on purpose: rainbow rings, chunky type, a different bright color for every section.",
      ],
      img: i("card.webp", 500, 684, "pink card: meet people, build projects, create communities"),
      imgW: 300,
    },
    {
      kind: "gallery",
      cols: 2,
      items: [
        { ...i("site-1.webp", 960, 2798, "landing page, first version"), caption: "landing page" },
        { ...i("site-2.webp", 960, 2761, "landing page, second version"), caption: "a later pass" },
      ],
    },
  ],
};
