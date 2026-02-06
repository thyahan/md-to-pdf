export type Theme =
  | "github"
  | "dracula"
  | "solarized-light"
  | "nord"
  | "tokyo-night"
  | "monokai"
  | "one-dark"
  | "gruvbox-dark"
  | "catppuccin"
  | "rose-pine";

export const THEME_CONFIG: Record<Theme, { editor: "light" | "dark"; codeStyle: "light" | "dark" }> = {
  github:            { editor: "dark",  codeStyle: "light" },
  dracula:           { editor: "dark",  codeStyle: "dark" },
  "solarized-light": { editor: "light", codeStyle: "light" },
  nord:              { editor: "dark",  codeStyle: "dark" },
  "tokyo-night":     { editor: "dark",  codeStyle: "dark" },
  monokai:           { editor: "dark",  codeStyle: "dark" },
  "one-dark":        { editor: "dark",  codeStyle: "dark" },
  "gruvbox-dark":    { editor: "dark",  codeStyle: "dark" },
  catppuccin:        { editor: "dark",  codeStyle: "dark" },
  "rose-pine":       { editor: "dark",  codeStyle: "dark" },
};
