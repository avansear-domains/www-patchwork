import { img, type Project } from "@/lib/project-types";

const i = (file: string, w: number, h: number, alt: string) => img("si-303", file, w, h, alt);

// Participants stay anonymous: no names, recordings, transcripts or identifying quotes.
export const si303: Project = {
  slug: "ux-research",
  title: "three ux studies: fashion, uniqlo, amtrak",
  year: 2026,
  type: "research",
  depth: "case study",
  line: "a semester of ux research methods: interviews about how students decide what to wear, a comparative analysis of uniqlo's website, and a usability test of booking a train on amtrak.",
  cover: i("journey.webp", 1590, 1426, "user journey map: shopping for fashion"),
  meta: [
    ["class", "si 303: ux research and design, winter 2026"],
    ["role", "solo researcher"],
    ["methods", "semi-structured interviews, affinity mapping, personas, journey maps, comparative analysis, usability testing"],
    ["participants", "kept anonymous"],
  ],
  blocks: [
    {
      kind: "text",
      label: "study 1 · interviews",
      heading: "how do students decide what to wear?",
      body: [
        "i wanted to understand how university students aged 18 to 25 define fashion for themselves, and how they decide what to wear, keep, modify or buy. i went in thinking it was all trends and brands, and quickly realized a lot of it happens online, through content and vlogs.",
        "i recruited through student discord servers, subreddits and group chats, screened people with a form, and ran five semi-structured interviews. everything here is anonymized.",
      ],
    },
    { kind: "image", img: i("affinity.webp", 900, 925, "affinity diagram of interview notes, grouped into themes"), caption: "affinity diagram: every interview note on a sticky, grouped into themes" },
    {
      kind: "text",
      heading: "the socially influenced loyalist",
      body: [
        "the clearest pattern became a persona: a student who wants clothes that are comfortable all day, sticks to stores they already trust, and feels a lot more confident buying something once friends or social media back it up. the journey map follows her from scrolling tiktok for ideas to deciding whether to keep or return.",
      ],
    },
    { kind: "image", img: i("persona.webp", 1600, 900, "persona: the socially influenced loyalist") },
    { kind: "quote", text: "if it's more than a 30-minute trip, it's not worth it.", by: "from the journey map" },
    {
      kind: "split",
      label: "study 2 · comparative analysis",
      heading: "uniqlo vs h&m, zara and gap",
      body: [
        "four global apparel retailers, same audience, same goal. i compared how their websites support shopping from discovery to checkout.",
        "uniqlo is the only one that uses images in its menus and ranks its best sellers, and its product cards carry the most information. gap has the clearest filters, showing active ones you can remove in one click. zara and h&m lean on text-only menus that are harder to scan.",
      ],
      img: i("uniqlo.webp", 1440, 810, "comparative analysis for uniqlo's user experience, title slide"),
      imgW: 460,
    },
    {
      kind: "text",
      label: "study 3 · usability test",
      heading: "booking a train on amtrak",
      body: [
        "three students who had never booked a train tried to plan a trip, book tickets and find things in their account on amtrak.com. i ran the test and wrote the report.",
        "every participant was fooled by a [continue] button that looked active before they'd finished the required steps. two of three couldn't find communication preferences at all, two of three never found rail passes in the booking flow, and all three missed policy details buried in walls of text.",
      ],
    },
    {
      kind: "gallery",
      cols: 2,
      paper: true,
      items: [
        { ...i("amtrak-summary.webp", 935, 1210, "usability test report executive summary"), caption: "the executive summary: five issues, five fixes" },
        { ...i("amtrak-issue.webp", 935, 1210, "explanation of the misleading continue button issue"), caption: "issue #1: the button that lies" },
      ],
    },
    {
      kind: "list",
      heading: "what i recommended to amtrak",
      items: [
        "grey out [continue] until every required choice is made, with inline hints for what's missing",
        "a labeled link to communication preferences, and merge the confusingly similar account and profile pages",
        "break policy pages into headings, bullet summaries and callouts",
        "put ticket types, including rail passes, in a dropdown inside the booking flow",
        "an earning history in the account menu, so points don't vanish into past trips",
      ],
    },
  ],
  outro: "three very different studies, one lesson: people almost never do what you assume they'll do, so go watch them.",
};
