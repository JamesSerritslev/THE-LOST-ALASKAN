import type { Metadata, Viewport } from "next";
import { Libre_Baskerville, Source_Sans_3 } from "next/font/google";
import { draftMode } from "next/headers";
import { PreviewTools } from "@/components/PreviewTools";
import { SiteFrame } from "@/components/SiteFrame";
import { getSiteChrome } from "@/sanity/lib/load";
import { SanityLive } from "@/sanity/lib/live";
import { buildMetadata, htmlLang, siteConfig } from "@/lib/site";
import "./globals.css";

const display = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: siteConfig.themeColor,
  width: "device-width",
  initialScale: 1,
};

// Shared home metadata fields (canonical, OG, Twitter). Title template kept separate below.
const rootMeta = buildMetadata({
  // Target: final title ≤ 60 characters.
  title: `${siteConfig.name} | ${siteConfig.tagline}`,
  // Target: 120–160 characters.
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: rootMeta.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.legalName }],
  generator: "Next.js",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  referrer: "origin-when-cross-origin",
  alternates: rootMeta.alternates,
  openGraph: rootMeta.openGraph,
  twitter: rootMeta.twitter,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  ...(siteConfig.verification.google || siteConfig.verification.bing
    ? {
        verification: {
          ...(siteConfig.verification.google
            ? { google: siteConfig.verification.google }
            : {}),
          ...(siteConfig.verification.bing
            ? { other: { "msvalidate.01": siteConfig.verification.bing } }
            : {}),
        },
      }
    : {}),
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const chrome = await getSiteChrome();
  const preview = (await draftMode()).isEnabled;

  return (
    <html lang={htmlLang()} className={`${display.variable} ${body.variable}`}>
      <body>
        <SiteFrame chrome={chrome}>{children}</SiteFrame>
        <SanityLive />
        {preview ? <PreviewTools /> : null}
      </body>
    </html>
  );
}
