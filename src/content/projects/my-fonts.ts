import { img, type Project } from "@/lib/project-types";

// Font files are in R2 under files/fonts/ (the old /myfonts/* urls redirect there too).
const FONTS: [name: string, file: string][] = [
  ["momo signature", "momo-signature.otf"], ["junicode", "junicode.zip"], ["stack sans", "stack-sans.zip"], ["clash grotesk", "clash-grotesk.zip"],
  ["hebi", "hebi.zip"], ["bluu next", "bluu-next.zip"], ["albatross", "albatross.otf"], ["pelicula", "pelicula.otf"],
  ["terminal grotesque", "terminal-grotesque.otf"], ["krikikrak", "krikikrak.zip"], ["goorm sans", "goorm-sans.zip"], ["paquito", "paquito.zip"],
  ["epilogue", "epilogue.zip"], ["melodrama", "melodrama.zip"], ["bristol", "bristol.otf"], ["boxing", "boxing.otf"],
  ["array", "array.zip"], ["general sans", "general-sans.zip"], ["dark london", "dark_london.otf"],
];

export const myFonts: Project = {
  slug: "my-fonts",
  title: "my fonts",
  year: 2025,
  type: "design",
  unlisted: true,
  depth: "shelf",
  line: "my favorite fonts lmao, y'all should use them too. click any of them to download.",
  cover: img("my-fonts", "cover.webp", 2000, 1250, "font specimens: albatross, pelicula, bristol, boxing, dark london, momo signature, terminal grotesque"),
  meta: [
    ["what", "a font shelf"],
    ["count", `${FONTS.length} fonts`],
  ],
  blocks: [{ kind: "image", img: img("my-fonts", "cover.webp", 2000, 1250, "a few of the fonts, set in themselves") }],
  links: FONTS.map(([label, file]) => ({ label, href: `/myfonts/${file}` })),
};
