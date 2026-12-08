import { img, type Project } from "@/lib/project-types";

const i = (file: string, w: number, h: number, alt: string) => img("rm-guide", file, w, h, alt);
const spread = (file: string, alt: string) => i(file, 1600, 800, alt);

export const rmGuide: Project = {
  slug: "rm-guide",
  title: "the rm guide",
  year: 2025,
  type: "writing",
  depth: "shelf",
  line: "a handbook for codeday regional managers on running your own codeday. it never shipped, but i love the work that went into it.",
  cover: spread("ideas.webp", "the idea factory spread: brainstorming tips with a qr code"),
  meta: [
    ["for", "codeday"],
    ["type", "handbook, layout + writing"],
    ["tools", "figma"],
  ],
  blocks: [
    {
      kind: "text",
      heading: "make it your flavor",
      body: [
        "regional managers run codeday in their own city, and most of them are doing it for the first time. the guide walks them through it in order: ideas, timeline, sponsors, the day before, the day of.",
        "it never became a real thing. the project got cancelled and i stopped working on it, so it's very incomplete. i still love what's here.",
        "the tone is a friend who's done it before. it opens by telling rms to make codeday their own, and keeps coming back to one rule: the earlier you start, the easier it is to organize.",
      ],
    },
    {
      kind: "gallery",
      cols: 2,
      items: [
        { ...spread("timeline.webp", "timeline spread"), caption: "timeline" },
        { ...spread("execution.webp", "ideas to execution spread"), caption: "ideas to execution" },
        { ...spread("sponsors.webp", "sponsorships and cold email spread"), caption: "sponsors" },
        { ...spread("before.webp", "before the event spread"), caption: "before the event" },
        { ...spread("during.webp", "during the event spread"), caption: "during the event" },
        { ...spread("remember.webp", "remember to make memories and have fun"), caption: "the last page" },
      ],
    },
    {
      kind: "split",
      heading: "plus a poster",
      body: ["a fill-in-the-city poster template, so every rm can announce their codeday without starting from scratch."],
      img: i("poster.webp", 1131, 1600, "codeday {city} begins here poster template"),
      imgW: 340,
    },
  ],
};
