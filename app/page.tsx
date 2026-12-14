import type { Metadata } from "next"

import { HomePage } from "@/components/home/home-page"

const title = "PayaGo: New in Town. Rooms, cabs, plans and bills"
const description =
  "Find a room or PG, share a cab, join plans, order together and split the bills when you're new somewhere. Free to start, in the UK and India."

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://payago.in",
  },
  openGraph: {
    title,
    description,
    url: "https://payago.in",
    siteName: "PayaGo",
    type: "website",
    images: [
      {
        url: "https://payago.in/og/home.jpg",
        width: 1200,
        height: 630,
        alt: "PayaGo: PayaGo on a phone: rooms, cabs, plans and bills for people new in town",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://payago.in/og/home.jpg"],
  },
}

export default function Home() {
  return <HomePage />
}
