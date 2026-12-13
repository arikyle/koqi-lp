import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Koqi for agents",
  description: "Find the listing appointments already in your contacts: CRM X-Ray, an 8 AM call list, nearby-sale alerts, voice-to-CMA and live seller CMAs.",
  alternates: { canonical: "https://koqi.ai/agents" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
