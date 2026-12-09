export type Theme = {
  name: string;
  bg: string;
  fg: string;
};

// Single source of truth for colors. First entry is the default.
// Circles in the navbar render right-to-left in this order.
export const themes: Theme[] = [
  { name: "noire", bg: "#0f0f0e", fg: "#f196e5" },
  { name: "sage", bg: "#e8efdc", fg: "#285024" },
  { name: "rosie", bg: "#9e2b25", fg: "#ffe8e4" },
  { name: "peach", bg: "#FFF0E4", fg: "#B3310D" },
];

export const defaultTheme = themes[0].name;
export const THEME_KEY = "theme";
// First visit on a device (nothing picked yet): follow the device's light/dark setting.
export const darkTheme = "noire";
export const lightTheme = "peach";

// CSS that sets --bg-color / --fg-color per theme, injected in the root layout.
export const themeCss = themes
  .map(
    (t, i) =>
      `${i === 0 ? ":root," : ""}[data-theme="${t.name}"]{--bg-color:${t.bg};--fg-color:${t.fg}}`,
  )
  .join("\n") +
  // before the script runs (or without js): light devices still get the light theme
  `\n@media (prefers-color-scheme: light){:root:not([data-theme]){--bg-color:${themes.find((t) => t.name === lightTheme)!.bg};--fg-color:${themes.find((t) => t.name === lightTheme)!.fg}}}`;
