import { img, type Project } from "@/lib/project-types";

export const dreamerInDisorder: Project = {
  slug: "dreamer-in-disorder",
  title: "dreamer in disorder",
  year: 2023,
  type: "writing",
  depth: "shelf",
  line: "a published book of 17 poems i wrote, put together for a publishing contest.",
  cover: img("dreamer-in-disorder", "cover.webp", 473, 754, "the cover of dreamer in disorder"),
  meta: [
    ["what", "a poetry collection, 17 poems"],
    ["year", "2023"],
  ],
  blocks: [
    {
      kind: "split",
      body: [
        "somewhere around 2021 i started liking writing poetry. so i ended up writing a few, and then putting them together for this random company's book publishing contest or something. i couldn't put together more than 17 lmao.",
        "yeah i was really bad back then, and i cringe reading those lines now. but ehh, it is still me doing something i love doing. so i'm proud regardless.",
        "you can get it on amazon, bookleaf or flipkart :)",
      ],
      img: img("dreamer-in-disorder", "cover.webp", 473, 754, "the cover of dreamer in disorder"),
      imgW: 300,
    },
  ],
  links: [
    { label: "amazon", href: "https://www.amazon.in/dreamer-disorder-Vishruth-Siddi/dp/9357743359" },
    { label: "bookleaf", href: "https://ebooks.bookleafpub.com/product-page/dreamer-in-disorder" },
    { label: "flipkart", href: "https://www.flipkart.com/dreamer-in-disorder/p/itmd7744d3b5ab5c" },
  ],
};
