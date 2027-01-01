import type { Metadata } from "next";

// Only the pages opting into the new mark use these files.
export const LAB_ICONS = {
  icon: [{ url: "/lab/luthor-lab.ico?v=q4", sizes: "any", type: "image/x-icon" }],
  shortcut: "/lab/luthor-lab.ico?v=q4",
  apple: [
    { url: "/lab/luthor-lab-apple.png", sizes: "180x180", type: "image/png" },
  ],
} satisfies Metadata["icons"];
