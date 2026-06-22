/** Google Keep dark — subtle gray note cards, no saturated accents */
export const keepCardColors: Record<string, string> = {
  website: "#303134",
  blogs: "#35363a",
  taxonomy: "#3c4043",
  ai: "#282a2d",
  api: "#383b3d",
  infra: "#2d2e30",
  mobile: "#414345",
};

export const keepCardAccents: Record<string, string> = {
  website: "#9aa0a6",
  blogs: "#bdc1c6",
  taxonomy: "#9aa0a6",
  ai: "#bdc1c6",
  api: "#9aa0a6",
  infra: "#80868b",
  mobile: "#bdc1c6",
};

export function getKeepColor(category: string) {
  return {
    bg: keepCardColors[category] ?? "#303134",
    accent: keepCardAccents[category] ?? "#9aa0a6",
    label: category,
  };
}
