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
  { name: "peach", bg: "#FFF6EF", fg: "#C9380F" },
];

export const defaultTheme = themes[0].name;
export const THEME_KEY = "theme";

// CSS that sets --bg-color / --fg-color per theme, injected in the root layout.
export const themeCss = themes
  .map(
    (t, i) =>
      `${i === 0 ? ":root," : ""}[data-theme="${t.name}"]{--bg-color:${t.bg};--fg-color:${t.fg}}`,
  )
  .join("\n");
