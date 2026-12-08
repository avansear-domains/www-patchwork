import { img, type Project } from "@/lib/project-types";

const i = (file: string, w: number, h: number, alt: string) => img("si-394", file, w, h, alt);

export const si394: Project = {
  slug: "jeep-avenger-ev",
  title: "jeep avenger ev: smart energy",
  year: 2025,
  type: "design",
  depth: "case study",
  line: "an in-car interface for stellantis that helps new ev drivers understand their battery, plan trips around charging, and drive more efficiently without being nagged.",
  cover: i("cover.webp", 960, 700, "center display: map, battery level 78%, estimated range 332 miles, and a green car showing charge"),
  meta: [
    ["role", "designer, si 394 (automotive ux); final project with tasnimah"],
    ["client", "stellantis"],
    ["timeline", "aug → dec 2025"],
    ["tools", "figma, epilogue, a traced jeep avenger"],
  ],
  blocks: [
    {
      kind: "text",
      heading: "tl;dr",
      body: [
        "stellantis gave us three prompts. we picked smart energy management for electric vehicles and designed for the jeep avenger ev: a center display, a driver display, and a phone app. the idea is simple: better battery efficiency comes from both the driver and the car, so help the driver understand what's going on and they'll fix it themselves.",
      ],
    },
    {
      kind: "list",
      heading: "key decisions",
      items: [
        "a trip planner in the phone app that schedules charging stops for you",
        "smart pop-ups on the center display that suggest a fix, then get out of the way",
        "a battery history that shows what's using your charge, for people with range anxiety",
        "a little gamification: points for driving efficiently",
      ],
    },
    { kind: "section", title: "process" },
    {
      kind: "split",
      label: "01 · learning the car",
      heading: "a non-driver studying dashboards",
      body: [
        "i don't drive, so i started by studying how cars already do it. i traced a real jeep avenger cluster and head unit, then blocked out where everything should live on a 1366×1024 center screen and a 1366×512 driver display.",
      ],
      img: i("jeep-cluster.webp", 366, 200, "photo of the jeep avenger instrument cluster"),
      imgW: 360,
    },
    {
      kind: "gallery",
      cols: 3,
      items: [
        { ...i("blockout.webp", 683, 512, "block-out of the center display: status bar, apps, navigation"), caption: "block-out" },
        { ...i("center-wire.webp", 683, 512, "center display with vehicle controls, map and media"), caption: "center display" },
        { ...i("driver-wire.webp", 683, 256, "driver display with speedometer, range and alerts"), caption: "driver display" },
      ],
    },
    {
      kind: "split",
      label: "02 · competitive analysis",
      heading: "jeep vs volvo vs hyundai",
      body: [
        "i compared the jeep avenger, volvo ex30 and hyundai kona: three small suvs with the same kind of buyer but very different ideas. volvo is minimal and safety-first, hyundai leans on physical buttons, jeep sits in between.",
        "the gap was obvious once i looked for it. none of them give live speed or efficiency tips, only the kona explains where your battery goes, and none of them make it fun, even though a lot of people buy evs because they care about the environment.",
      ],
      img: i("comp.webp", 1000, 1238, "competitive analysis of three car interfaces"),
      paper: true,
      maxH: 460,
      imgW: 340,
    },
    { kind: "image", img: i("research.webp", 1440, 810, "research summary slide") },
    {
      kind: "text",
      label: "03 · scenario a",
      heading: "a winter road trip in a new ev",
      body: [
        "for a driver in their mid-30s, new to electric cars, planning a five-day winter trip. the phone app asks about the trip and works out where and how long to charge each day, so the drive goes smoothly.",
      ],
    },
    { kind: "gallery", cols: 2, items: [i("a1.webp", 1440, 810, "trip planner: pick your dates"), i("a2.webp", 1440, 810, "trip planner: plan each day")] },
    { kind: "image", img: i("trip.webp", 1600, 335, "the full trip planner flow on the phone") },
    {
      kind: "text",
      label: "04 · scenario b",
      heading: "nudges that disappear",
      body: [
        "for any driver still learning their car. smart notifications pop up at the top of the center display with one action button and a cancel button, then disappear after 5 seconds so they never distract. we think every jeep, and the rest of stellantis, should have this.",
      ],
    },
    { kind: "gallery", cols: 2, items: [i("b1.webp", 1440, 810, "center display with a low battery suggestion"), i("b2.webp", 1440, 810, "center display with an efficiency pop-up")] },
    {
      kind: "text",
      label: "05 · scenario c",
      heading: "where did my battery go?",
      body: [
        "for drivers with range anxiety, especially people switching from gas cars. a battery section shows your history since the last charge and over the last week, and how much each part of the car is using, so you can predict your range instead of worrying about it.",
      ],
    },
    { kind: "gallery", cols: 2, items: [i("c1.webp", 1440, 810, "battery level and range on the center display"), i("c2.webp", 1440, 810, "battery usage chart for this trip")] },
    {
      kind: "split",
      label: "06 · style guide",
      heading: "dark, blue, and one orange",
      body: [
        "near-black surfaces, a bright jeep blue for actions, deep navy for depth, and one orange for warnings. everything is set in epilogue, from 48 down to 16.",
      ],
      img: i("style.webp", 1440, 810, "style guide: colors and type sizes"),
      imgW: 520,
    },
  ],
  outro:
    "jeep's evs are built for the city, but they're still off-road machines at heart. we wanted the screens to make new ev drivers feel less anxious and a bit more adventurous.",
  thanks: "made with tasnimah for stellantis.",
};
