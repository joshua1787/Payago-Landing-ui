import type { Metadata } from "next"

import { Moved } from "@/components/site/moved"

export const metadata: Metadata = {
  title: "Moved: PayaGo",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://payago.in/blog/barcelona-group-trip-budget/" },
}

export default function MovedPage() {
  return <Moved to="/blog/barcelona-group-trip-budget/" label="Read the Barcelona group trip guide" />
}
