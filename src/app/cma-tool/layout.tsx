import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The CMA tool",
  description: "Build a CMA you can defend: recent comparable sales, your read of the home, and a client-ready report in your branding.",
  alternates: { canonical: "https://koqi.ai/cma-tool" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
