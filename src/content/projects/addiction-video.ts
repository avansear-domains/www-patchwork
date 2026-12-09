import { img, type Project } from "@/lib/project-types";

export const addictionVideo: Project = {
  slug: "addiction-video",
  title: "addiction video",
  year: 2024,
  type: "made",
  depth: "shelf",
  line: "a video about smartphones and how they're fucking humanity over, made for a class.",
  cover: img("addiction-video", "thumb.webp", 1280, 720, "a still from the addiction video"),
  meta: [
    ["what", "a short video, for a class"],
    ["year", "2024"],
  ],
  blocks: [
    { kind: "text", body: ["i made this video for a class but, idk, even if i cringe on it as i look back, it's still something i made :)"] },
    { kind: "video", youtube: "xrTL5KoUhKI" },
  ],
};
