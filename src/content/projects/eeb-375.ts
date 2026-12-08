import { img, type Project } from "@/lib/project-types";

const i = (file: string, w: number, h: number, alt: string) => img("eeb-375", file, w, h, alt);

export const eeb375: Project = {
  slug: "eeb-375",
  title: "insights from trees",
  year: 2026,
  type: "design",
  depth: "case study",
  line: "a whole semester spent looking at one ginkgo tree through science, art and economics. it ended in a zine i designed and printed for everyone in the class.",
  cover: i("cover.webp", 1600, 1000, "a stack of printed ginkgo biloba zines"),
  meta: [
    ["class", "eeb 375: insights from trees, fall 2026"],
    ["my tree", "a ginkgo biloba on campus"],
    ["made", "journals, watercolors, a slide deck, a story, a zine"],
    ["tools", "watercolor, pencil, figma, a printer"],
  ],
  blocks: [
    {
      kind: "text",
      heading: "tl;dr",
      body: [
        "everyone in the class picks one tree and studies it all semester, through a new lens every week: science, drawing, economics, history, ethics. mine was a ginkgo. it got me designing for fun again, after a summer without a laptop.",
      ],
    },
    { kind: "quote", text: "the question is not what you look at, but how you look and whether you see.", by: "thoreau, on the syllabus" },
    { kind: "section", title: "the semester" },
    {
      kind: "split",
      label: "01 · observation",
      heading: "weekly visits",
      body: [
        "every week: go sit with the tree, write a journal entry, then make something from what you noticed. one week i took off my glasses, closed one eye and held a ginkgo leaf at the edge of my vision so it looked like i was standing on it. another, i listed everything that lives on it: lichen, moss, spiders, birds, ants, squirrels.",
      ],
      img: i("journal.webp", 612, 900, "handwritten journal entry about looking at a ginkgo leaf"),
      paper: true,
      maxH: 420,
      imgW: 300,
    },
    {
      kind: "gallery",
      cols: 4,
      items: [
        i("watercolor-1.webp", 370, 900, "watercolor of the tree, top and bottom halves"),
        i("watercolor-2.webp", 594, 900, "watercolor of a tree trunk and green leaves"),
        i("painting.webp", 586, 900, "painting of a brown trunk with small yellow ginkgo leaves"),
        i("bark.webp", 900, 871, "pencil rubbing of ginkgo bark"),
      ],
    },
    {
      kind: "text",
      label: "02 · writing",
      heading: "the one left behind",
      body: [
        "for the creative writing piece, i wrote as the ginkgo. a tree that only celebrates its birthday once a century, that has seen halley's comet more than five times, and that humans call a living fossil when really it just feels like the last of its family. it's a little sad and a little funny, which is how ginkgos are.",
      ],
    },
    {
      kind: "quote",
      text: "humans call me one of the “living fossils” because my family has survived for 270 million years, but really, i just feel like the one left behind.",
    },
    {
      kind: "text",
      label: "03 · the final presentation",
      heading: "a slide deck drawn in ms paint",
      body: [
        "my final presentation was about the li jiawan grand ginkgo king, the legends around it, and ginkgo fun facts, told by a stick figure in a fake ms paint window. no serious slides allowed.",
      ],
    },
    {
      kind: "gallery",
      cols: 4,
      items: [
        i("slide-hi.webp", 1000, 825, "slide: a stick figure saying hi"),
        i("slide-king.webp", 1000, 825, "slide: let's talk about the li jiawan grand ginkgo king"),
        i("slide-facts.webp", 1000, 825, "slide: ginkgo biloba, more fun facts"),
        i("slide-bye.webp", 1000, 825, "slide: ok bye"),
      ],
    },
    {
      kind: "split",
      label: "04 · the zine",
      heading: "something you can hold",
      body: [
        "most classes leave you with nothing but canvas submissions. this one gave us watercolor books, a class playlist and our art up on the screen every week, so i wanted to give something physical back.",
        "i designed a one-sheet ginkgo zine that folds into a booklet: a ginkgo id card, fun facts, a crossword, a map of everyone's trees, a blank page to draw your own tree, and refolding instructions with the class playlist on the back. there's a student version and a version for the professor and ta.",
      ],
      img: i("zine-pages.webp", 900, 1196, "the zine pages laid out in green and black"),
      maxH: 480,
      imgW: 360,
    },
    {
      kind: "gallery",
      cols: 3,
      items: [
        { ...i("zine-student.webp", 612, 396, "student zine plan"), caption: "student zine" },
        { ...i("zine-prof.webp", 612, 396, "professor and ta zine plan"), caption: "professor + ta zine" },
        { ...i("zine-back.webp", 612, 396, "back page: how to refold it, and the class playlist"), caption: "the back: refolding steps + playlist" },
      ],
    },
    {
      kind: "gallery",
      cols: 2,
      paper: true,
      items: [i("zine-tree.webp", 400, 518, "zine page: a ginkgo tree illustration"), i("zine-crossword.webp", 400, 518, "zine page: a ginkgo crossword")],
    },
  ],
  outro: "i don't think i'll ever stop making art from non-art things now.",
  locked: { label: "the thank-you emails (private)", href: "/vault/eeb-375" },
  thanks: "thanks to dr. marjorie weber and avery logan.",
};
