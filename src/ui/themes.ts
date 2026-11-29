export const THEMES = [
  { id: "palm", label: "Warm Palm-Leaf Ivory" },
  { id: "editorial", label: "Crisp Editorial Paper" },
  { id: "night", label: "Calm Night Ink" },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];
