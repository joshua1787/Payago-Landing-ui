import type { Metadata } from "next"

import { Moved } from "@/components/site/moved"

export const metadata: Metadata = {
  title: "Moved: PayaGo",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://payago.in/blog/group-travel-tokyo-itinerary/" },
}

export default function MovedPage() {
  return <Moved to="/blog/group-travel-tokyo-itinerary/" label="Read the Tokyo group trip guide" />
}
