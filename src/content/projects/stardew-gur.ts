import { img, type Project } from "@/lib/project-types";

const i = (file: string, w: number, h: number, alt: string) => img("stardew-gur", file, w, h, alt);
const slide = (file: string, alt: string) => i(file, 960, 540, alt);

export const stardewGur: Project = {
  slug: "stardew-gur",
  title: "stardew valley: how discoverable is it?",
  year: 2026,
  type: "research",
  depth: "case study",
  line: "games user research on stardew valley's first six days: can new players figure out the core mechanics with no tutorial? mostly, no.",
  cover: slide("cover.webp", "pixel-art night sky over a forest, the title slide"),
  meta: [
    ["class", "si 342: games and ux, winter 2026"],
    ["type", "group games user research study"],
    ["methods", "screener survey, think-aloud playtests, interviews"],
    ["players", "7 people new to farming sims"],
  ],
  blocks: [
    {
      kind: "text",
      heading: "the question",
      body: [
        "stardew valley is loved for its long, open-ended play, and it barely has a tutorial. our hypothesis: new players miss core mechanics and misunderstand their goals in the early game, because everything depends on discovering it yourself.",
        "research question: how discoverable are the core mechanics and interactions in the first six in-game days?",
      ],
    },
    { kind: "gallery", cols: 2, items: [slide("hypothesis.webp", "we believe players may miss core mechanics and misunderstand goals"), slide("playtests.webp", "so we did some playtests")] },
    {
      kind: "text",
      label: "method",
      heading: "watching people play",
      body: [
        "a screener survey picked people who play games but have never played a farming sim. each played for six in-game days or 90 minutes while thinking out loud, with an observer taking notes, then did a 30-minute semi-structured interview.",
      ],
    },
    {
      kind: "text",
      label: "findings",
      heading: "three things kept going wrong",
      body: [
        "only 2 of 7 players planted seeds on day 1. only 3 of 7 crafted anything in six full days. only 2 of 7 caught more than two kinds of fish. people mixed up left and right click, didn't know the keybinds, and couldn't tell if an action had worked or if they were even allowed to do it.",
      ],
    },
    {
      kind: "gallery",
      cols: 3,
      items: [
        { ...slide("discovery.webp", "core mechanic discovery findings"), caption: "core mechanic discovery" },
        { ...slide("interaction.webp", "interaction technique findings"), caption: "interaction techniques" },
        { ...slide("feedback.webp", "lack of feedback and affordances findings"), caption: "feedback + affordances" },
      ],
    },
    {
      kind: "split",
      label: "comparison",
      heading: "what similar games do",
      body: ["we compared it with fields of mistria and roots of pacha, newer farming games that guide players a little more at the start."],
      img: slide("comparisons.webp", "comparison of fields of mistria, roots of pacha and stardew valley"),
      imgW: 460,
    },
    {
      kind: "list",
      heading: "what we'd tell the developers",
      items: [
        "add a user guide: the biggest difference from similar games, and the easiest way to keep a lot more players",
        "context-specific interactions, with a toggle so experienced players keep their freedom",
        "minimal tooltips at the start, then one only when you fail the same action twice in a row",
        "a bigger interaction range, at least for talking to npcs",
      ],
    },
    {
      kind: "gallery",
      cols: 3,
      items: [
        slide("rec-context.webp", "recommendation: context specific interactions"),
        slide("rec-tooltips.webp", "recommendation: better tooltips"),
        slide("rec-npc.webp", "recommendation: extended npc interaction range"),
      ],
    },
  ],
  outro: "the charm of stardew is figuring it out yourself. the trick is letting people stay stuck just long enough to enjoy it, not long enough to quit.",
};
