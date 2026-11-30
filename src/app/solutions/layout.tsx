import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "What Koqi does",
  description: "CMAs, CRM, market reads, prospecting and campaigns, all working through one conversation with Koqi AI.",
  alternates: { canonical: "https://koqi.ai/solutions" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
