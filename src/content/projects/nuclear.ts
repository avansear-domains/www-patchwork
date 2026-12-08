import { img, type Project } from "@/lib/project-types";

const i = (file: string, w: number, h: number, alt: string) => img("nuclear", file, w, h, alt);

export const nuclear: Project = {
  slug: "nuclear",
  title: "nuclear",
  year: 2025,
  type: "product",
  depth: "case study",
  line: "a note-taking and learning app for students, built by five friends as a startup over a summer. i was the only designer: brand, design system, product and landing page.",
  cover: i("cover.webp", 1600, 896, "the nuclear app: a note open in the editor with the file upload panel on top"),
  meta: [
    ["role", "sole designer: brand, ui, design system"],
    ["team", "me, ojas, karman, sathya, parnika"],
    ["timeline", "a whole summer, 2025"],
    ["tools", "figma, linear, a typescript + tailwind ui library"],
  ],
  blocks: [
    {
      kind: "text",
      heading: "tl;dr",
      body: [
        "drop in any file (pdfs, docs, slides, images) and nuclear turns it into notes, then flashcards, quizzes and a tutor that walks you through a learning plan. there's a proper text editor in every note, with latex for the math nerds.",
        "i designed every part of it, and kept redesigning it all summer as the product changed under us. we scrapped it in the end, when the big ai companies shipped the same ideas and took the market before we could.",
      ],
    },
    { kind: "section", title: "process" },
    {
      kind: "split",
      label: "01 · first sketch",
      heading: "blocks and crates",
      body: [
        "the whole model started as a napkin sketch for jonas: notes live in blocks, and blocks live in crates. a crate is a semester or a class (“fall 25 crate”), a block is a topic (“phy block”). everything else in the app hangs off those two ideas.",
      ],
      img: i("sketch.webp", 960, 540, "hand-drawn sketch of blocks and crates"),
      paper: true,
      imgW: 420,
    },
    {
      kind: "split",
      label: "02 · running design",
      heading: "one designer, four engineers",
      body: [
        "before anyone drew a screen, i wrote down how design would work: pick colors and fonts, use heavy grain, size things with ratios instead of pixels, plan for framer animations, and decide responsiveness from desktop to phone.",
        "then the workflow. i design a component, open a linear ticket linked to the figma, and anyone picks it up and codes it. every decision went into a design doc i updated weekly.",
      ],
      img: i("plan.webp", 1000, 950, "meeting notes: shit we gotta do, shit i gotta do, workflow"),
      paper: true,
      maxH: 460,
      imgW: 360,
    },
    { kind: "quote", text: "no component will be made without a prior figma from me." },
    {
      kind: "text",
      label: "03 · the big idea",
      heading: "easy, medium, hard",
      body: [
        "not everyone wants the same help. so nuclear asks one question when you sign up: how do you want to use it? easy is for people who want everything handed to them. medium is for people who want to actually learn, and it makes you finish the learning before it unlocks the shortcuts. hard is for people who already take good notes and just want a little help.",
      ],
    },
    {
      kind: "gallery",
      cols: 2,
      items: [
        { ...i("onboarding.webp", 960, 540, "onboarding screen: how do you want to use nuclear?"), caption: "“lemme take notes first”, “i want to actually learn”, “just make stuff for me”." },
        { ...i("modes.webp", 1000, 1139, "the three modes described as personas"), caption: "who each mode is for, written as people we knew." },
      ],
    },
    {
      kind: "text",
      label: "04 · brand + system",
      heading: "a logo, three colors, and a ui library",
      body: [
        "the mark is a single swoosh that works in purple, teal and orange, on light and dark. those three colors became the whole palette. the components lived in our own ui library, built in typescript and tailwind, documented in public.",
      ],
    },
    {
      kind: "gallery",
      cols: 4,
      items: [
        i("logo-dark.webp", 775, 775, "nuclear logo on dark"),
        i("logo-light.webp", 775, 775, "nuclear logo on light"),
        i("colors.webp", 975, 1602, "nuclear color palette, dark"),
        i("uix.webp", 1000, 1226, "uix library docs in dark and light, and the onboarding screen"),
      ],
    },
    {
      kind: "text",
      label: "05 · the product",
      heading: "the dashboard, notes, quizzes, flashcards",
      body: [
        "a dashboard of crates, a notes editor with headings and latex, quizzes that learn from your mistakes, and flashcards that track your hits and misses. everything was drawn at five breakpoints, from a 350px phone up to 1280px.",
      ],
    },
    { kind: "image", img: i("screens.webp", 1600, 1014, "nuclear desktop screens: dashboard, note, and note with sidebar") },
    { kind: "image", img: i("userflow.webp", 1445, 660, "nuclear user flow from sign up to the three modes"), paper: true },
    {
      kind: "split",
      label: "06 · the pitch",
      heading: "the landing page",
      body: [
        "“nuclear is ai for learning.” drag in any file and get notes that actually help, quizzes that know you, and flashcards that know your misses. pricing came in month, semester and year plans, and the semester plan's selling point was “that's just two meals.”",
      ],
      img: i("landing.webp", 1100, 1637, "nuclear landing page: nuclear is ai for learning"),
      maxH: 520,
      imgW: 420,
    },
    { kind: "image", img: i("mobile.webp", 900, 1455, "nuclear mobile screens"), maxH: 560 },
  ],
  outro:
    "we called it in the end. the industry leaders shipped study modes, flashcards and file-to-notes faster than five students could, and the market went with them. it's still the most i've ever designed for one thing.",
};
