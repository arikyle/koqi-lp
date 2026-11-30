import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Koqi for brokerages",
  description: "See who on your roster prices well, coach on evidence, and put your brand on every report.",
  alternates: { canonical: "https://koqi.ai/brokerages" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
