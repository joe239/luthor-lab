import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LAB_ICONS } from "@/components/lab/labIcons";

export const metadata: Metadata = { icons: LAB_ICONS };

export default function OndeLayout({ children }: { children: ReactNode }) {
  return children;
}
