import type { Metadata } from "next";

// Only the pages opting into the new mark use these files.
export const LAB_ICONS = {
  icon: [{ url: "/lab/luthor-lab.ico?v=q4b", sizes: "any", type: "image/x-icon" }],
  shortcut: "/lab/luthor-lab.ico?v=q4b",
  apple: [
    { url: "/lab/luthor-lab-apple.png?v=q4b", sizes: "180x180", type: "image/png" },
  ],
} satisfies Metadata["icons"];

export function browserFavicon(url: string) {
  return {
    icon: [{ url, sizes: "any", type: "image/x-icon" }],
    shortcut: url,
  };
}

export const NONNA_ICONS = {
  ...browserFavicon("/lab/nonna.ico"),
  apple: [{ url: "/apple-icon.png?v=q4b", sizes: "180x180", type: "image/png" }],
} satisfies Metadata["icons"];

export const ONDE_ICONS = {
  ...browserFavicon("/lab/onde.ico?v=2"),
  apple: LAB_ICONS.apple,
} satisfies Metadata["icons"];
