import { img, type Project } from "@/lib/project-types";

const i = (file: string, w: number, h: number, alt: string) => img("skybound", file, w, h, alt);

export const skybound: Project = {
  slug: "skybound",
  title: "collapse city",
  year: 2025,
  type: "game",
  depth: "shelf",
  line: "a board game about traveling the world: business cities pay more, cultural cities level you up, and remote cities hand you special cards.",
  cover: i("board-2.webp", 1600, 1600, "game board: a world map with colored continents and dice spaces in each corner"),
  meta: [
    ["type", "board game concept"],
    ["made", "logo, boards, rules, money"],
    ["tools", "figma"],
  ],
  blocks: [
    {
      kind: "split",
      heading: "one mark on everything",
      body: ["the collapse city logo goes on the back of the coins, the cards, the materials and the boards themselves, so every piece reads as part of the same set."],
      img: i("logo.webp", 1200, 1200, "collapse city logo, white pixel lettering on black"),
      imgW: 380,
    },
    {
      kind: "text",
      heading: "how it plays",
      body: [
        "you move between cities on a world map. each kind of city does something different: business cities give you 1.5x money, cultural cities give 2x xp, and remote cities give you a chance to draw special cards.",
        "xp comes in tiers, and each tier unlocks different perks.",
      ],
    },
    {
      kind: "gallery",
      cols: 2,
      items: [
        { ...i("board-1.webp", 1600, 1600, "early board: a diamond-shaped world map"), caption: "first board, a diamond world map" },
        { ...i("board-2.webp", 1600, 1600, "final board with dice spaces"), caption: "the board with spinners and corner spaces" },
      ],
    },
    { kind: "image", img: i("rules.webp", 1200, 2648, "hand-drawn rules sketch: city list, map and notes"), caption: "the rules, sketched out first", paper: true, maxH: 900 },
  ],
};
