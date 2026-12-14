import type React from "react"
import type { Metadata, Viewport } from "next"
import "@fontsource-variable/outfit"
import "@fontsource-variable/bricolage-grotesque"
import "@fontsource-variable/inter"
import "./globals.css"
import { CookieBanner } from "@/components/cookie-banner"
import { PwaInstallBanner } from "@/components/pwa-install-banner"
import { AnalyticsLoader } from "@/components/analytics-loader"

const siteUrl = "https://payago.in"
const siteName = "PayaGo"
const defaultTitle = "PayaGo: New in Town. Rooms, cabs, plans and bills"
const defaultDescription =
  "Find a room or PG, share a cab, join plans, order together and split the bills when you're new somewhere. Free to start, in the UK and India."
const defaultOgImage = "/og/home.jpg"
const ogImage = `${siteUrl}${defaultOgImage}`
const appIcon = "/icon.svg"
const logoImage = `${siteUrl}${appIcon}`
const gaMeasurementId = "G-89EG0EBHV0"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  title: {
    default: defaultTitle,
    template: "%s | PayaGo",
  },
  description: defaultDescription,
  keywords: [
    "find a room",
    "flatmates",
    "PG for rent",
    "shared accommodation",
    "share a cab",
    "moving to a new city",
    "split expenses",
    "shared bills",
    "PayaGo",
  ],
  authors: [{ name: "PayaGo Ltd", url: siteUrl }],
  creator: "PayaGo Ltd",
  publisher: "PayaGo Ltd",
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
    type: "website",
    locale: "en_GB",
    url: siteUrl,
    siteName,
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "PayaGo — AI Group Travel Planning",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [ogImage],
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: [
      { url: appIcon, sizes: "any", type: "image/svg+xml" },
    ],
    shortcut: appIcon,
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    title: siteName,
    capable: true,
    statusBarStyle: "black-translucent",
  },
}

export const viewport: Viewport = {
  themeColor: "#0d1220",
  width: "device-width",
  initialScale: 1,
}

const websiteSchema = {
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: siteName,
  url: siteUrl,
  description: defaultDescription,
  inLanguage: "en-GB",
  publisher: {
    "@id": `${siteUrl}/#organization`,
  },
}

const organizationSchema = {
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: siteName,
  url: siteUrl,
  logo: {
    "@type": "ImageObject",
    url: logoImage,
  },
  description: defaultDescription,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    url: `${siteUrl}/contact`,
  },
}

const softwareApplicationSchema = {
  "@type": "SoftwareApplication",
  "@id": `${siteUrl}/#software`,
  name: siteName,
  url: siteUrl,
  description: defaultDescription,
  applicationCategory: "TravelApplication",
  operatingSystem: "Web",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "GBP",
    availability: "https://schema.org/PreOrder",
    description:
      "Free early-access waitlist; final partner pricing and booking terms are reviewed before any provider-led booking.",
  },
  image: ogImage,
  inLanguage: "en-GB",
  publisher: {
    "@id": `${siteUrl}/#organization`,
  },
}

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [organizationSchema, websiteSchema, softwareApplicationSchema],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-GB">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="pg-site font-sans antialiased bg-[#FAFAF8] text-slate-900">
        <AnalyticsLoader measurementId={gaMeasurementId} />
        {children}
        <PwaInstallBanner />
        <CookieBanner />
      </body>
    </html>
  )
}
