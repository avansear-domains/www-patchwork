import { img, type Project } from "@/lib/project-types";

const slide = (file: string, alt: string) => img("si-350", file, 1440, 810, alt);

export const si350: Project = {
  slug: "a2-government",
  title: "students vs. city hall",
  year: 2026,
  type: "research",
  depth: "case study",
  line: "field research for the city of ann arbor on why university students barely engage with local government, and what the city could change. presented to the city's communications director.",
  cover: slide("cover.webp", "title slide: student engagement with a2 government"),
  meta: [
    ["class", "si 350: ux field research in the public sector, winter 2026"],
    ["client", "city of ann arbor"],
    ["my team", "a2fixit, the city's issue-reporting app"],
    ["methods", "diary study, survey, interviews, empathy map, journey map"],
  ],
  blocks: [
    {
      kind: "text",
      heading: "the problem",
      body: [
        "students are a huge part of ann arbor's population, but the city struggles to reach them. they're temporary residents with their own habits, and the city's channels (meetings, the website, the a2fixit app) weren't built around how students actually get information.",
        "the class split into four teams covering a2fixit, a downtown development, emergency sirens and snow parking. i was on the a2fixit team.",
      ],
    },
    { kind: "split", label: "the hook", heading: "she's not the only one", body: ["45 out of 100 survey respondents had seen something wrong in the city and never reported it."], img: slide("not-reported.webp", "45 out of 100 survey respondents did not report their complaint"), imgW: 460 },
    {
      kind: "text",
      label: "methods",
      heading: "three ways in",
      body: [
        "a two-week diary study (69 entries from 13 students, including a public meeting, an a2fixit report and a city hall visit each), a survey of around 100 students, and over two dozen short interviews. we were upfront that the diaries were forced interactions for course credit, not natural ones.",
      ],
    },
    { kind: "gallery", cols: 2, items: [slide("diary.webp", "diary study method and breakdown"), slide("surveys.webp", "survey method and results")] },
    {
      kind: "text",
      label: "what we found",
      heading: "students care. they just don't know how.",
      body: [
        "students do notice city problems, especially roads and sidewalks. but almost half take no action, and the most common reason was “i don't know how to”, well ahead of “i don't feel the need to.” in the diaries, only three students opened a2fixit without the class making them, and “confusing” was the second most common word used about it.",
        "so they complain to friends and on tiktok instead of to the city, and it starts to feel like nothing ever gets better.",
      ],
    },
    { kind: "gallery", cols: 2, items: [slide("engagement.webp", "engagement is difficult with the lack of clear, accessible ways"), slide("updates.webp", "students need to choose when and how to receive updates")] },
    { kind: "image", img: slide("journey.webp", "journey map of a student trying to report a cracked sidewalk") },
    {
      kind: "list",
      heading: "what we recommended",
      items: [
        "push updates through channels students already use, like email and instagram",
        "make a2fixit easier to find and use, with clear feedback after you submit",
        "put qr codes and info where students already are, like busy bus stops",
        "use street signs for things like snow parking bans, because that's where students look",
      ],
    },
    { kind: "gallery", cols: 2, items: [slide("relevant.webp", "show information where it's relevant"), slide("signs.webp", "use existing signs and promote web sign-ups")] },
    { kind: "image", img: slide("barrier.webp", "conclusion: the main barrier and overall recommendations") },
  ],
  outro: "the city already has the tools. they just don't line up with how students live. small fixes to communication and discoverability could make it work.",
  thanks: "a2fixit team: ava wadle, joy huang, zihang wang and me. thanks to the city of ann arbor.",
};
