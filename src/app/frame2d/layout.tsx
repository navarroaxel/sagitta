import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frame Diagram Simulator — Sagitta",
  description:
    "Interactive 2D frame internal force diagram simulator (N, Q, M)",
};

export default function Frame2DLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
