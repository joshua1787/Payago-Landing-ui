import type { Metadata } from "next"

import { SiteFooter } from "@/components/site/site-footer"
import { SiteNav } from "@/components/site/site-nav"
import { ItemGrid, PageHero, Section } from "@/components/site/page-parts"
import { StoreButtons } from "@/components/site/store-buttons"

const title = "How to split rent and bills with flatmates, fairly | PayaGo"
const description =
  "A simple way to split rent, Wi-Fi, electricity and groceries with flatmates in the UK or India. Fair splits for different room sizes, and one place that shows who owes what."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://payago.in/split-rent-with-flatmates" },
  openGraph: { title, description, url: "https://payago.in/split-rent-with-flatmates", type: "article" },
}

const WAYS = [
  { title: "Equal split", body: "Best when rooms are the same size. £1,800 rent between 3 is £600 each." },
  { title: "By room size", body: "The bigger room pays more. Give each person shares, like 3 : 2 : 2, and PayaGo works out the amounts." },
  { title: "Exact amounts", body: "When you've agreed fixed figures, enter them exactly. The rest of the bills can still split equally." },
]

const BILLS = [
  { title: "Rent", body: "Usually one person pays the landlord. Add it once a month and everyone sees their share." },
  { title: "Wi-Fi, electricity, gas, water", body: "Whoever pays types it in the flat's chat, like \"electricity 1600\", and it's split." },
  { title: "Groceries and shared things", body: "Add them as they happen. Split only between the people who share them." },
  { title: "Moving in and out", body: "Deposits and one-off costs go in the same place, so nothing gets forgotten when someone leaves." },
]

export default function Page() {
  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      <SiteNav />
      <main>
        <PageHero title="Split rent and bills with flatmates, without the awkward chats.">
          <p>
            One person pays the landlord, another pays the Wi-Fi, someone buys the milk. Here&apos;s a fair way to split it all, and an app that keeps the running total for free.
          </p>
          <StoreButtons start="Start a flat group free" />
        </PageHero>
        <Section title="Three fair ways to split rent.">
          <ItemGrid items={WAYS} />
        </Section>
        <Section title="Every bill in one place." tone="deep" intro="Make a group for the flat, and type each bill in its chat the way you'd say it.">
          <ItemGrid items={BILLS} cols={2} />
        </Section>
        <Section title="Settle up once a month.">
          <p className="max-w-[38rem] text-[17px] leading-[1.6] text-[#475569]">
            At the end of the month PayaGo shows the fewest payments that clear everything. Pay by UPI or bank transfer, mark it paid, and start the next month level. If someone&apos;s slow, Ask for me sends the reminder for you.
          </p>
          <StoreButtons start="Try it with your flat" />
        </Section>
      </main>
      <SiteFooter />
    </div>
  )
}
