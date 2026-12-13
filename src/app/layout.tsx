import type { Metadata } from "next";
import { Inter, Inter_Tight, Fraunces, JetBrains_Mono } from "next/font/google";
import { LenisProvider } from "@/components/LenisProvider";
import { MotionProvider } from "@/components/MotionProvider";
import {
  organizationSchema,
  webSiteSchema,
  softwareApplicationSchema,
  howToSchema,
} from "@/lib/schema";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-jb-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500"],
  style: ["normal", "italic"],
  display: "swap",
});

const SITE_URL = "https://koqi.ai";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Koqi | Find your next listing appointment",
    template: "%s | Koqi",
  },
  description:
    "Koqi finds the sellers already in your contacts. Every morning: three homeowners worth calling, the reason, and an opener. CRM X-Ray, nearby-sale alerts, voice-to-CMA and live seller CMAs. Free during beta.",
  keywords: [
    "real estate prospecting app",
    "listing appointment",
    "real estate CRM prospecting",
    "find sellers in my CRM",
    "just sold neighbor prospecting",
    "real estate morning call list",
    "seller CMA",
    "CMA net proceeds",
    "real estate farming",
    "Follow Up Boss prospecting",
    "Lofty prospecting",
    "AI for listing agents",
    "California real estate agent tools",
  ],
  authors: [{ name: "Koqi", url: SITE_URL }],
  creator: "Koqi",
  publisher: "Koqi",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Koqi: your next listing is already in your contacts",
    description:
      "Every morning, Koqi hands you the homeowners worth calling today, with the reason and an opener. Nothing goes out without your approval. Free during beta.",
    url: SITE_URL,
    siteName: "Koqi",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Koqi: your next listing is already in your contacts",
    description:
      "Every morning, Koqi hands you the homeowners worth calling today, with the reason and an opener. Free during beta.",
    creator: "@koqiai",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/icon.svg",
  },
  category: "technology",
  other: {
    "theme-color": "#2A9D8F",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable} ${mono.variable} ${fraunces.variable} antialiased`}
    >
      <head>
        <meta name="theme-color" content="#2A9D8F" />
        <link rel="canonical" href={SITE_URL} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(webSiteSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(softwareApplicationSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(howToSchema()),
          }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <MotionProvider>
          <LenisProvider>{children}</LenisProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
