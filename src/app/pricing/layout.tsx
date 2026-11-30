import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Koqi is free during the public beta. Role-based pricing for agents and brokerages comes at launch.",
  alternates: { canonical: "https://koqi.ai/pricing" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
