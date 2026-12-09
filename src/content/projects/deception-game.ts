import { img, type Project } from "@/lib/project-types";

export const deceptionGame: Project = {
  slug: "deception-game",
  title: "deception game",
  year: 2024,
  type: "made",
  depth: "shelf",
  line: "a tiny unity game for a class that's more than what it looks like.",
  cover: img("deception-game", "thumb.webp", 1280, 720, "a dim room with a tv, from the deception game"),
  meta: [
    ["made in", "unity"],
    ["brief", "make a game that has more than what it looks like"],
    ["year", "2024"],
  ],
  blocks: [
    {
      kind: "text",
      body: [
        "this is a small project i made in unity. it's a low lit room with no instructions. just a tv and a message on it.",
        "there's a pikachu statue hidden in a room behind the tv lol. this was for a class and the goal was to make a game that has more than what it looks like.",
      ],
    },
    { kind: "video", youtube: "PsGY_1DarXM" },
  ],
};
