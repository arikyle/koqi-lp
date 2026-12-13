import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LenisProvider } from "@/components/LenisProvider";
import { MotionProvider } from "@/components/MotionProvider";
import {
  organizationSchema,
  webSiteSchema,
  softwareApplicationSchema,
  howToSchema,
} from "@/lib/schema";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
  category: "technology",
  other: {
    "theme-color": "#0EA5E9",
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
      className={`${geist.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <meta name="theme-color" content="#0EA5E9" />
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
