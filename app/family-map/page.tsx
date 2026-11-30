import type { Metadata } from "next"

import { HomeNav } from "@/components/home/home-nav"
import { FamilyMap } from "@/components/home/family-map"
import { SiteFooter } from "@/components/site/site-footer"

export const metadata: Metadata = {
  title: "Family Map | PayaGo",
  description: "A private, encrypted note of where your money is, for the one person you name, after a waiting period you choose.",
  alternates: { canonical: "https://payago.in/family-map" },
}

export default function Page() {
  return (
    <div className="min-h-screen bg-black">
      <HomeNav appUrl="https://app.payago.in" />
      <main className="pg-flush pt-[72px]">
        <FamilyMap />
      </main>
      <SiteFooter />
    </div>
  )
}
