import { img, type Project } from "@/lib/project-types";

const i = (file: string, alt: string) => img("plaster-moulds", file, 1000, 1000, alt);

export const plasterMoulds: Project = {
  slug: "plaster-moulds",
  title: "plaster moulds",
  year: 2024,
  type: "made",
  depth: "shelf",
  line: "two plaster pieces: one that reads “a” and “v” for my names, and one about egypt's contrast between chaos and simplicity.",
  cover: i("av1.webp", "plaster block with a serif a cast into it"),
  meta: [
    ["medium", "plaster, cast from moulds i built"],
    ["year", "2024"],
  ],
  blocks: [
    {
      kind: "text",
      heading: "a / v",
      body: [
        "this piece is literally me. my real name's vishruth, but online i go by “avan”. the letters “a” and “v” have been in pretty much every logo or sketch i've made for myself.",
        "the cool thing is they've got really similar shapes, so i made a mould that says “a” on one side and “v” on the other. i went for a serif style look. kinda works on the bottom of the “a” and top of the “v”.",
      ],
    },
    { kind: "gallery", cols: 2, items: [i("av1.webp", "the a side of the plaster piece"), i("av2.webp", "the v side of the plaster piece")] },
    {
      kind: "text",
      heading: "egyptia",
      body: [
        "this next piece came out of my love for egypt. i've always been obsessed with how cairo has these huge modern buildings right next to ancient pyramids, like wtf that contrast is insane.",
        "one half of the block is this chaotic structure with tons of shapes, and the other half is just nothing lmao.",
        "idk maybe it shows how even a simple surface can pop if you put it in the right spot. everyone's trying to think outside the box, but honestly, sometimes the box is the coolest place to be.",
      ],
    },
    {
      kind: "gallery",
      cols: 2,
      items: [
        i("egyptia1.webp", "egyptia plaster block, chaotic side"),
        i("egyptia2.webp", "egyptia plaster block from above"),
        i("egyptia3.webp", "egyptia plaster block, side view"),
        i("egyptia4.webp", "egyptia plaster block, the plain half"),
      ],
    },
  ],
};
