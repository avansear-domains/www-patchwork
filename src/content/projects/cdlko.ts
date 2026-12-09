import { img, type Project } from "@/lib/project-types";

const i = (file: string, w: number, h: number, alt: string) => img("cdlko", file, w, h, alt);

export const cdlko: Project = {
  slug: "codeday-lucknow",
  title: "codeday lucknow",
  year: 2025,
  type: "design",
  depth: "shelf",
  line: "the t-shirt for codeday lucknow 2025, and a sheet of stickers for 2026.",
  cover: i("mock.webp", 1600, 1143, "black t-shirt mockup, front and back"),
  meta: [
    ["for", "codeday lucknow"],
    ["made", "t-shirt (2025), stickers (2026)"],
    ["tools", "figma"],
  ],
  blocks: [
    {
      kind: "text",
      heading: "the shirt",
      body: ["small ducks and the codeday lucknow mark on the front. the back is a grid of doodled tiles in yellow and red, made for the city."],
    },
    {
      kind: "gallery",
      cols: 3,
      items: [
        { ...i("front.webp", 1131, 1600, "t-shirt front artwork"), caption: "front" },
        { ...i("back.webp", 1131, 1600, "t-shirt back artwork, a grid of doodles"), caption: "back" },
        { ...i("logo.webp", 900, 900, "muskuraiye aap lucknow mein hain, on a yellow circle"), caption: "the lockup" },
      ],
    },
    { kind: "image", img: i("design.webp", 1200, 1200, "the back artwork up close"), maxH: 800 },
    {
      kind: "gallery",
      cols: 3,
      items: [
        { ...i("stickers.webp", 649, 460, "codeday lucknow sticker sheet"), caption: "stickers, 2026" },
        { ...i("sticker-duck.webp", 231, 338, "swag duck sticker with sunglasses"), caption: "swag duck" },
        { ...i("sticker-grass.webp", 498, 228, "wanna touch some grass? popup sticker"), caption: "touch grass" },
      ],
    },
  ],
};
