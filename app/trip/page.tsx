import type { Metadata } from "next"

import { Moved } from "@/components/site/moved"

export const metadata: Metadata = {
  title: "Moved: PayaGo",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://payago.in/" },
}

export default function MovedPage() {
  return <Moved to="/" label="Go to PayaGo" />
}
