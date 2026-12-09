import { img, type Project } from "@/lib/project-types";

const i = (file: string, w: number, h: number, alt: string) => img("codeday-bottle", file, w, h, alt);

export const codedayBottle: Project = {
  slug: "codeday-bottle",
  title: "codeday bottle",
  year: 2025,
  type: "product",
  depth: "shelf",
  line: "a doodle wrap for codeday's sipper bottle, grown out of the doodle style ankita and i made for codeday kolkata 2024.",
  cover: i("pattern-black.webp", 1600, 1067, "white doodles on black: laptops, ducks, pizza, a heart"),
  meta: [
    ["for", "codeday"],
    ["type", "merch, illustration"],
    ["made with", "ankita"],
    ["commissioned by", "tyler menezes, codeday"],
    ["tools", "figma"],
  ],
  blocks: [
    {
      kind: "text",
      body: [
        "ankita and i made a doodle style for codeday kolkata 2024. tyler menezes liked it enough to commission a sipper bottle that expanded on the same design language.",
        "laptops, pizza, rubber ducks, a 'touch some grass?' popup, a music player, the codeday heart. everything is a single-weight line, so it prints cleanly all the way around the bottle.",
      ],
    },
    { kind: "image", img: i("mockup.webp", 1600, 650, "vector art next to the bottle mockup"), caption: "vector art and the mockup" },
    { kind: "image", img: i("pattern-white.webp", 1600, 1035, "the same pattern in white line art"), caption: "light version" },
  ],
  links: [{ label: "see it in the codeday shop", href: "https://shop.codeday.org/products/16oz-vacuum-insulated-stainless-steel-mug?variant=43058855837833" }],
};
