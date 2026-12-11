import type { NextConfig } from "next";

// Allow next/image to optimize images served from the R2 public URL.
const r2Host = process.env.R2_PUBLIC_URL ? new URL(process.env.R2_PUBLIC_URL).hostname : undefined;

// Addresses from the old site (avansear.com before the redesign) that now live somewhere else.
const OLD_PROJECTS: Record<string, string> = {
  codeday_bottle: "codeday-bottle", cdkol24: "codeday-kolkata", cdlko25: "codeday-lucknow", uofm_gpt: "um-gpt", board_game: "skybound",
  color_grid: "color-grid", "my-fonts": "my-fonts", plaster_moulds: "plaster-moulds", worst_remote: "worst-remote",
};
const OLD_ARCHIVE: Record<string, string> = {
  addiction: "addiction-video", deception: "deception-game", dreamer: "dreamer-in-disorder", earsketch: "random-music-project",
  foam_core: "foam-core", nuclear: "nuclear", portfolio: "og-website",
};

const nextConfig: NextConfig = {
  agentRules: false,
  async redirects() {
    const moved = (prefix: string, map: Record<string, string>) =>
      Object.entries(map).map(([from, to]) => ({ source: `/${prefix}/${from}`, destination: `/${to}`, permanent: true }));
    return [
      ...moved("projects", OLD_PROJECTS),
      ...moved("archive", OLD_ARCHIVE),
      { source: "/projects", destination: "/patchwork", permanent: true },
      { source: "/work", destination: "/patchwork", permanent: true },
      // shortcuts into the (key-locked) admin pages
      { source: "/:hub(admin|edit)", destination: "/cms", permanent: false },
      { source: "/writings/:x(admin|edit|add)", destination: "/cms/w", permanent: false },
      { source: "/patchwork/:x(admin|edit|add)", destination: "/cms/p", permanent: false },
      // <page>/edit opens its editor: a writing's at /cms/w, anything else (a project) at /cms/p
      { source: "/writings/:slug/edit", destination: "/cms/w/:slug", permanent: false },
      { source: "/:slug([a-z0-9][a-z0-9_-]*)/edit", destination: "/cms/p/:slug", permanent: false },
      { source: "/resume", destination: "/resume.pdf", permanent: false },
      { source: "/resume/pdf", destination: "/resume.pdf", permanent: true },
      // the font downloads on /my-fonts moved to R2
      ...(process.env.R2_PUBLIC_URL ? [{ source: "/myfonts/:file", destination: `${process.env.R2_PUBLIC_URL}/files/fonts/:file`, permanent: true }] : []),
    ];
  },
  experimental: {
    // CMS uploads go through a server action; allow big batches of photos.
    serverActions: { bodySizeLimit: "500mb" },
  },
  images: {
    // Vercel's free image resizing allowance ran out (Dec 2026: new sizes failed with 402), so images load
    // straight from R2 and Spotify as they are. Uploads are already compressed; pictures load lazily.
    unoptimized: true,
    remotePatterns: [
      ...(r2Host ? [{ protocol: "https" as const, hostname: r2Host }] : []),
      { protocol: "https", hostname: "i.scdn.co" }, // Spotify album art
    ],
  },
};

export default nextConfig;
