import { img, type Project } from "@/lib/project-types";

const i = (file: string, w: number, h: number, alt: string) => img("cdh-24", file, w, h, alt);
const post = (file: string, alt: string) => i(file, 1000, 1000, alt);

export const cdh24: Project = {
  slug: "codeday-hyderabad",
  title: "codeday hyderabad 2024",
  year: 2024,
  type: "design",
  depth: "shelf",
  line: "i set the look for codeday hyderabad in its first few weeks, then left the team. they kept the design language all the way to the event.",
  cover: post("post-1.webp", "coming soon! codeday hyderabad 3.0 post in red and pink"),
  meta: [
    ["for", "codeday hyderabad"],
    ["made", "mood board, palette, social posts"],
    ["tools", "figma"],
  ],
  blocks: [
    {
      kind: "text",
      body: [
        "i worked on this for a few weeks: a mood board, a palette of red, pink, peach and blush, and the first announcement posts. then i stepped away from the team.",
        "the part i'm proud of is what happened after: they kept building on the same look for the rest of the event.",
      ],
    },
    {
      kind: "gallery",
      cols: 3,
      items: [
        { ...post("post-1.webp", "coming soon post"), caption: "coming soon" },
        { ...post("post-2.webp", "14th to 15th december post"), caption: "the dates" },
        { ...post("post-3.webp", "niat campus post"), caption: "the venue" },
      ],
    },
    { kind: "image", img: i("palette.webp", 430, 82, "palette: red, pink, peach, blush, black, off-white"), caption: "palette", maxH: 120 },
    { kind: "image", img: i("moodboard.webp", 1600, 1447, "mood board"), caption: "mood board", maxH: 900 },
  ],
};
