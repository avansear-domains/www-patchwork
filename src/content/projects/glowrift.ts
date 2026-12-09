import { img, type Project } from "@/lib/project-types";

const i = (file: string, w: number, h: number, alt: string) => img("glowrift", file, w, h, alt);
const slide = (file: string, alt: string) => i(file, 1440, 810, alt);

export const glowrift: Project = {
  slug: "glowrift",
  title: "glowrift: verdana",
  year: 2026,
  type: "design",
  depth: "case study",
  line: "a pitch for an original first-person action rpg: four heroes with swappable powers, a planet covered in cyber forest, and a broken world tree to fix.",
  cover: slide("cover.webp", "glowrift: verdana title slide with the main characters"),
  meta: [
    ["class", "si 342: games and ux, winter 2026"],
    ["type", "group game concept + pitch"],
    ["made", "world, characters, hud, architecture, concept testing, pitch"],
    ["tools", "figma"],
  ],
  blocks: [
    {
      kind: "text",
      heading: "the pitch",
      body: [
        "verdana is a planet blanketed by cyber forest, with a floating city hanging above the canopy. at the center is the world tree that powers everything, and the aristocrats up top have broken it. you play valen and his friends, crossing four biomes to repair it.",
        "it's first-person, open-world and pve only: play solo and swap between characters for different missions, or team up in co-op.",
      ],
    },
    { kind: "image", img: slide("world.webp", "world view: the planet verdana and its regions") },
    {
      kind: "text",
      label: "the world",
      heading: "four biomes and a capitol",
      body: ["each biome is its own level with its own missions and side quests: a cyber forest, a trade market, a puzzle port, and the capitol in the middle."],
    },
    {
      kind: "gallery",
      cols: 3,
      items: [
        { ...slide("arrakeen.webp", "cyber forest biome: arrakeen"), caption: "arrakeen, the cyber forest" },
        { ...slide("dalaran.webp", "trade market biome: dalaran"), caption: "dalaran, the trade market" },
        { ...slide("carthage.webp", "puzzled port biome: carthage"), caption: "carthage, the puzzle port" },
      ],
    },
    {
      kind: "text",
      label: "the characters",
      heading: "borrowed powers, remixed",
      body: [
        "the class gave us a set of small student-made games to borrow mechanics from. each hero got one, changed to fit the world: valen toggles light to phase through solid objects (but it drains, so you can't leave it on), rue teleports in a radius around her, atom's grappling hook is electrified so it can disarm enemies, and a glowswarm became light particles stored in valen's wrist wraps.",
      ],
    },
    {
      kind: "gallery",
      cols: 3,
      items: [
        { ...slide("valen.webp", "character sheet: valen"), caption: "valen" },
        { ...slide("atom.webp", "character sheet: atom, a robot"), caption: "atom" },
        { ...slide("mobs.webp", "enemy designs"), caption: "mobs" },
      ],
    },
    { kind: "gallery", cols: 2, items: [slide("light.webp", "borrowed mechanic: light, what we kept and changed"), slide("hud.webp", "the hud, with a danger warning when entering a new biome")] },
    {
      kind: "text",
      label: "testing + planning",
      heading: "checking the vibe with players",
      body: [
        "we ran in-person concept tests with players aged 18 to 25 who play open-world games or rpgs, rating characters and environments on visual style, mood and interest. then the boring-but-real part: a gameplay diagram, a game architecture, a path to a vertical slice in unity, and a go-to-market plan built on a free-to-play gacha model.",
      ],
    },
    { kind: "gallery", cols: 2, items: [slide("testing.webp", "concept testing method and insights"), slide("gameplay.webp", "gameplay diagram")] },
    { kind: "image", img: slide("greenlight.webp", "why you should greenlight us") },
  ],
  outro: "free to play, anime-inspired art in a cyberpunk forest, four ability kits and co-op without toxic pvp. we asked them to greenlight it.",
};
