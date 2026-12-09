import { img, type Project } from "@/lib/project-types";

export const randomMusicProject: Project = {
  slug: "random-music-project",
  title: "random music project",
  year: 2024,
  type: "made",
  depth: "shelf",
  line: "a little music bit i made with python on earsketch, to fool around and learn it.",
  cover: img("random-music-project", "cover.webp", 2000, 1250, "colored clips on tracks, like a music sequencer"),
  meta: [
    ["made with", "python, on earsketch"],
    ["year", "2024"],
  ],
  blocks: [
    {
      kind: "text",
      body: [
        "this was a small music bit i made to fool around and learn to do earsketch with python.",
        "open it on earsketch and hit run to listen to it hehe. it's a nice one imo.",
        "(now that i played it back, oh god i can't help but cringe but ig you'll always cringe at something you did in the past.)",
      ],
    },
  ],
  links: [{ label: "listen on earsketch", href: "https://earsketch.gatech.edu/earsketch2/?sharing=r2kkOcgDqpomxSZcyjmu5Q" }],
};
