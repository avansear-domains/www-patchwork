import { img, type Project } from "@/lib/project-types";

export const colorGrid: Project = {
  slug: "color-grid",
  title: "color grid",
  year: 2024,
  type: "made",
  depth: "shelf",
  line: "a grid of colored pixels in a gradient, to show off hue shift. made for mel's color theory class.",
  cover: img("color-grid", "grid.webp", 1440, 1440, "a square grid of painted color swatches shifting in hue"),
  meta: [
    ["class", "color theory, with mel winston"],
    ["year", "2024"],
  ],
  blocks: [
    {
      kind: "text",
      body: [
        "i did this for mel's color theory class.",
        "it was so fun doing stuff in her class. the class would start at like 8pm in the night, and end around 10.30 ish. it was soo chill and so awesome.",
        "everyone would come in, hang out, sometimes we'd all get pizza, and work on our projects together! mel was awesome <3",
      ],
    },
    { kind: "image", img: img("color-grid", "grid.webp", 1440, 1440, "the color grid"), maxH: 720 },
  ],
  links: [{ label: "mel's work", href: "https://www.melwinstonart.com/" }],
};
