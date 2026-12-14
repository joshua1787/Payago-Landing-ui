import type { Metadata } from "next"

import { GetRedirect } from "./get-redirect"

export const metadata: Metadata = {
  title: "Get PayaGo",
  description: "Opens PayaGo on the App Store, Google Play or the web, depending on your device.",
  robots: { index: false },
}

export default function Page() {
  return <GetRedirect />
}
