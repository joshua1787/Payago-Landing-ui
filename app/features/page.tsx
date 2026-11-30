import type { Metadata } from "next"
import Link from "next/link"

import { HomeNav } from "@/components/home/home-nav"
import { UseCases } from "@/components/home/use-cases"
import { GroupLife } from "@/components/home/group-life"
import { TripKitty } from "@/components/home/trip-kitty"
import { MoneyTools } from "@/components/home/money-tools"
import { MeetCat } from "@/components/home/meet-cat"
import { ProductShot } from "@/components/home/product-shot"
import { Features } from "@/components/home/features"
import { SiteFooter } from "@/components/site/site-footer"
import { StoreButtons } from "@/components/site/store-buttons"

const title = "Features: everything PayaGo does | PayaGo"
const description =
  "Every PayaGo feature: group types, item-by-item splits, Swiggy and Zomato order reading, the talking cat, UPI settle up, the trip kitty, Close your day, Ask PayaGo, Can I buy this, Family Map and more."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://payago.in/features" },
  openGraph: { title, description, url: "https://payago.in/features", type: "website", images: ["https://payago.in/og/home.jpg"] },
}

export default function Page() {
  return (
    <div className="min-h-screen bg-[#FBFBFD]">
      <HomeNav appUrl="https://app.payago.in" />
      <main className="pg-flush">
        <section className="px-6 pb-8 pt-[140px] text-center">
          <h1 className="mx-auto max-w-4xl font-display text-[clamp(2.8rem,7vw,6rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-black">Everything PayaGo does.</h1>
          <p className="mx-auto mt-6 max-w-[34rem] text-[clamp(1.1rem,1.8vw,1.35rem)] leading-[1.45] text-[#6E6E73]">Every feature that&apos;s live today, for groups and for you. All free.</p>
          <div className="flex justify-center"><StoreButtons start="Start free" /></div>
        </section>
        <UseCases />
        <GroupLife />
        <TripKitty />
        <MoneyTools />
        <ProductShot />
        <MeetCat />
        <section data-nav="dark" className="bg-black px-6 py-20 text-center text-white">
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-semibold tracking-[-0.035em]">Family Map</h2>
          <p className="mx-auto mt-4 max-w-[32rem] text-[17px] leading-[1.5] text-[#A1A1A6]">If something happens, the one person you name can find where your money is, after a waiting period you choose.</p>
          <Link href="/family-map/" className="mt-6 inline-block rounded-full border border-white/25 px-6 py-3 font-display text-[16px] font-semibold hover:bg-white/10">How Family Map works</Link>
        </section>
        <Features />
      </main>
      <SiteFooter />
    </div>
  )
}
