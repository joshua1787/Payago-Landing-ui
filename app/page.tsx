import type { Metadata } from "next"

import { HomePage } from "@/components/home/home-page"

const title = "PayaGo: split trip and flat bills with friends, free"
const description =
  "Split bills with friends, flatmates and trip groups. Free, with no cap on how many bills you add. Type a bill in the group chat, see who owes whom, and settle up. On iPhone, Android and the web, in pounds, dollars, euros, rupees and dirhams."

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
        alt: "PayaGo: a gold coin with rings of money in orbit around it",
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
