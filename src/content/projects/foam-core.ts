import { img, type Project } from "@/lib/project-types";

const i = (file: string, alt: string) => img("foam-core", file, 1024, 1024, alt);

export const foamCore: Project = {
  slug: "foam-core",
  title: "foam core",
  year: 2024,
  type: "made",
  depth: "shelf",
  line: "lego style blocks remade in foam core: seven identical stackable pieces. harder than i thought, but super fun.",
  cover: i("foam-1.webp", "white foam core blocks with pegs, stacked like legos"),
  meta: [
    ["class", "sculpting, with ahmed ozsever"],
    ["brief", "7 identical stackable pieces that still look unique together"],
    ["year", "2024"],
  ],
  blocks: [
    {
      kind: "text",
      body: [
        "i was always in love with legos because they're a one size fits all solution but also somehow end up letting everyone show off their creativity.",
        "so when it came to doing something with foam core, the goal was to create 7 identical stackable pieces that still worked together with all other pieces to look unique.",
        "naturally my mind went to legos lol, and so i did, i literally remade legos with foam core. honestly, i thought trying to remake something that already exists would be easy but fuck, it wasn't. i completely forgot to account for the fact that the top pegs need to go into the block above with a snug fit, so i had to remake the whole thing again.",
        "all in all, great fucken project. loved working with foam core. i wish i could spend all my days working in a sculpting studio. kudos to ahmed ozsever (my sculpting prof).",
      ],
    },
    {
      kind: "gallery",
      cols: 2,
      items: [
        i("foam-1.webp", "foam core blocks, stacked"),
        i("foam-2.webp", "foam core block, close up"),
        i("foam-5.webp", "foam core blocks, another stack"),
        i("foam-3.webp", "foam core blocks laid out"),
        i("foam-4.webp", "foam core blocks from the side"),
      ],
    },
  ],
};
