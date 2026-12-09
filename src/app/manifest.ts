import { tagline } from "@/lib/site";
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "avan's portfolio",
    short_name: "avan",
    description: tagline(),
    start_url: "/",
    display: "browser",
    background_color: "#111111",
    theme_color: "#111111",
    icons: [{ src: "/favi.png", sizes: "any", type: "image/png" }],
  };
}
