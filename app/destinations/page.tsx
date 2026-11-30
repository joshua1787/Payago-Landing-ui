import type { Metadata } from "next"

import { Moved } from "@/components/site/moved"

export const metadata: Metadata = {
  title: "Moved: PayaGo",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://payago.in/trip-split-calculator/" },
}

export default function MovedPage() {
  return <Moved to="/trip-split-calculator/" label="Split a group trip" />
}
