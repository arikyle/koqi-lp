import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Koqi for agents",
  description: "Show up prepared: Koqi AI drafts the work, your CMA holds up, and your record proves you price homes right.",
  alternates: { canonical: "https://koqi.ai/agents" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
