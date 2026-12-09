import { img, type Project } from "@/lib/project-types";

const i = (file: string, w: number, h: number, alt: string) => img("cdk-24", file, w, h, alt);

export const cdk24: Project = {
  slug: "codeday-kolkata",
  title: "codeday kolkata 2024",
  year: 2024,
  type: "design",
  depth: "shelf",
  line: "the identity kit for codeday kolkata: a howrah-bridge logo, a flock of ducks, award badges, stickers and tees.",
  cover: i("badges.webp", 1155, 1200, "four round award badges: special prize, best in class game, best in class app, best in show"),
  meta: [
    ["for", "codeday kolkata"],
    ["made", "logo, mascots, badges, stickers, tees, social"],
    ["tools", "figma"],
  ],
  blocks: [
    {
      kind: "split",
      heading: "the bridge",
      body: ["the logo draws the city's bridge with the letters of kolkata hanging from it, with the codeday heart on top."],
      img: i("logo.webp", 1200, 1200, "codeday kolkata logo: letters forming a bridge"),
      imgW: 380,
    },
    { kind: "image", img: i("ducks.webp", 2000, 245, "a row of duck mascots in different poses"), caption: "the ducks" },
    {
      kind: "gallery",
      cols: 2,
      items: [
        { ...i("pfps.webp", 1600, 623, "duck profile pictures in colored circles"), caption: "duck pfps" },
        { ...i("stickers.webp", 1600, 989, "sticker sheet"), caption: "stickers" },
      ],
    },
    { kind: "image", img: i("tees.webp", 1222, 1600, "t-shirt designs in black and white"), caption: "tees", maxH: 900 },
    { kind: "image", img: i("light.webp", 2400, 358, "light mode set of posts"), caption: "light mode posts" },
  ],
};
