import { img, type Project } from "@/lib/project-types";

const i = (file: string, w: number, h: number, alt: string) => img("um-gpt", file, w, h, alt);

export const umGpt: Project = {
  slug: "um-gpt",
  title: "um-gpt redesign",
  year: 2025,
  type: "design",
  depth: "case study",
  line: "redesigning the university of michigan's ai chat around shared spaces, so students can research, take notes and study together.",
  cover: i("hero.webp", 1600, 900, "executive summary slide: the um-gpt redesign shown on a laptop and phone"),
  meta: [
    ["role", "solo designer, si 307 (ui design)"],
    ["client", "generative ai at uofm"],
    ["timeline", "aug → dec 2025"],
    ["tools", "figma, autolayout, components, lucide icons"],
  ],
  blocks: [
    {
      kind: "text",
      heading: "tl;dr",
      body: [
        "um-gpt is the university's own ai chat. it works, but it's a blank chat box, just like everyone else's. my redesign focuses on shared experiences: students create spaces, invite classmates or professors, attach files and notes as context, and work with the ai together in real time.",
      ],
    },
    {
      kind: "list",
      heading: "key decisions",
      items: [
        "notetaking built in",
        "export anything: a note, a chat, or a whole space",
        "invite anyone with a umich account",
        "three modes: research, study, guide",
        "collapsible menus",
      ],
    },
    { kind: "section", title: "process" },
    {
      kind: "split",
      label: "01 · warm-up",
      heading: "the worst remote",
      body: [
        "the semester started backwards: use ai to research a user, then design the worst possible tv remote for them on purpose. buttons the same size and shape, tiny labels, a voice button buried in the middle. breaking every need on purpose made it obvious what a good design has to protect.",
      ],
      img: i("remote.webp", 792, 1368, "sketch of the worst tv remote with annotations"),
      paper: true,
      maxH: 380,
    },
    {
      kind: "split",
      label: "02 · sketching",
      heading: "crazy 8s for an ai tool",
      body: [
        "eight quick ideas that aren't the usual login-and-textbox stuff: a files section tied to cloud storage, unit conversions as hover tooltips, a to-do list that updates itself from your chats, and a “thought dump” you can talk into and come back to later. then one idea, fleshed out into an 8-frame task flow.",
      ],
      img: i("crazy8.webp", 792, 1500, "crazy 8 sketches of ai chat features"),
      paper: true,
      maxH: 380,
    },
    {
      kind: "text",
      label: "03 · three directions",
      heading: "spaces, notes, to-do lists",
      body: ["three really different ideas, each in desktop and mobile, in black and white only."],
    },
    {
      kind: "gallery",
      cols: 2,
      items: [
        {
          ...i("spaces.webp", 1280, 768, "spaces wireframe: a research space with personas, context files and instructions"),
          title: "spaces.",
          caption:
            "like chats, but built for research: invite other students, add gpt personas tuned to different views, attach links and files as context, and set instructions every gpt follows.",
        },
        {
          ...i("todo.webp", 1280, 768, "to-do list wireframe: a brownie recipe chat that creates a checklist"),
          title: "to-do lists.",
          caption:
            "gpt keeps lists that update with your chats. check off the grocery list and it updates the recipe list too, so it always knows where you are in an assignment. the third idea, notes, let you set a default response style once.",
        },
      ],
    },
    {
      kind: "text",
      label: "04 · wireframes + inclusivity",
      heading: "going all-in on spaces",
      body: [
        "i picked spaces and built six pages in desktop and mobile with autolayout and components. three-dot menus show on hover on desktop but stay visible on mobile, because phone users might never find a hidden option. still no color, so hierarchy had to come from shades of black and white.",
      ],
    },
    {
      kind: "quote",
      text: "inclusive design, imo, is about giving everyone, regardless of their device or condition, a similar experience. not the same experience, but the same ease of access.",
    },
    { kind: "image", img: i("wire.webp", 1600, 406, "desktop wireframes for creating a space, connected by arrows") },
    {
      kind: "split",
      label: "05 · first impressions",
      heading: "the landing page",
      body: [
        "the page a logged-out student sees first. it answers one question: why use um-gpt over chatgpt? the answer is privacy. chats are encrypted, you own your data, and nothing is used for training. then a side-by-side comparison, an faq, and an anonymous feedback form.",
      ],
      img: i("landing.webp", 1100, 1289, "um-gpt landing page: why should you use um-gpt, with three feature cards"),
      maxH: 480,
      imgW: 420,
    },
    {
      kind: "text",
      label: "06 · high fidelity + testing",
      heading: "the final design, then watching someone use it",
      body: [
        "twelve pages in full fidelity, then a usability test with a partner. five tasks, like “you want all your si201 things in one place, what's your first step?” and “how would you invite a person to a space?”",
      ],
    },
    { kind: "image", img: i("final.webp", 1600, 313, "final desktop flow for creating a space") },
    {
      kind: "split",
      heading: "what the test showed",
      body: [
        "my tester didn't know what a “space” was, so spaces and notes need info icons.",
        "people expect to right-click a space to invite someone, or find it in settings. buttons need labels next to their icons, and shared chats should show who said what, like a group chat.",
      ],
      img: i("test.webp", 595, 1150, "usability testing notes with key findings"),
      paper: true,
      maxH: 340,
      imgW: 260,
    },
    {
      kind: "cards",
      heading: "what made it in",
      items: [
        ["notes, built in", "take notes in class straight into um-gpt, so the ai already has the context when you ask for help."],
        ["export anything", "um-gpt deletes data after 30 days. export a note, chat or whole space as txt, doc or pdf."],
        ["invite people", "search anyone with an @umich.edu account and add them to a note, chat or space."],
        ["research mode", "every answer cites real sources, plus a citation report so crediting work is easy."],
        ["study mode", "turns your notes and files into questions, quizzes and flashcards."],
        ["guide mode", "never answers directly. it only nudges you in the right direction."],
      ],
    },
  ],
  outro:
    "heads up: two of these ideas showed up in a chatgpt update while i was working on this. so we should probably build the rest before they get there first ;)",
  links: [{ label: "open the figma file ↗", href: "https://www.figma.com/design/VWchUR7auW0rhyUQrRcya0" }],
  thanks: "thanks to james rampton and micheal hess.",
};
