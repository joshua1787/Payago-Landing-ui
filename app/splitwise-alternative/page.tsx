import type { Metadata } from "next"

import { SiteFooter } from "@/components/site/site-footer"
import { SiteNav } from "@/components/site/site-nav"
import { ItemGrid, PageHero, Section } from "@/components/site/page-parts"
import { StoreButtons } from "@/components/site/store-buttons"

const title = "A free Splitwise alternative with no daily limit | PayaGo"
const description =
  "Looking for a Splitwise alternative? PayaGo splits trip, flat and group bills free, with no cap on how many expenses you add. Type bills in a group chat and settle in the fewest payments."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://payago.in/splitwise-alternative" },
  openGraph: { title, description, url: "https://payago.in/splitwise-alternative", type: "website" },
}

const REASONS = [
  { title: "No daily limit", body: "Add as many bills as the trip throws at you. Every core feature is free, with nothing held back for a paid plan." },
  { title: "Type it like a message", body: "\"Dinner 2400\" or \"£84 taxi\" in the group chat becomes a bill everyone can see. No forms." },
  { title: "Fewest payments", body: "PayaGo untangles who owes whom, so six debts can become two payments." },
  { title: "Ask for me", body: "Tap once and the reminder comes from PayaGo, so you're not the one chasing friends." },
  { title: "UPI in India, any bank in the UK", body: "Settle by UPI in one tap in India, or pay by bank and mark it paid in the UK." },
  { title: "Friends join from a link", body: "Share the group on WhatsApp. People can join in their browser without installing anything." },
]

const SWITCH = [
  { title: "1. Start your next group in PayaGo", body: "Your next trip, or next month's flat bills. It takes about a minute." },
  { title: "2. Share the link", body: "Drop it in the WhatsApp group. Friends join from the browser or the app." },
  { title: "3. Settle the old app's balances there", body: "No need to move history. Clear what's left, and carry on in PayaGo." },
]

export default function Page() {
  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      <SiteNav />
      <main>
        <PageHero title="A free Splitwise alternative, with no daily limit.">
          <p>
            Splitwise is a good app, but its free plan limits how many expenses you can add each day and keeps some features for its paid plan. PayaGo splits trip, flat and group bills for free, with no cap.
          </p>
          <StoreButtons />
        </PageHero>
        <Section title="Why groups switch to PayaGo." intro="Everything you need to split with friends, free.">
          <ItemGrid items={REASONS} />
        </Section>
        <Section title="Switching takes a minute." tone="deep">
          <ItemGrid items={SWITCH} />
        </Section>
        <section className="px-6 pb-16 pt-4">
          <p className="mx-auto max-w-7xl text-[13px] text-[#64748B]">
            Splitwise is a trademark of its owner. PayaGo isn&apos;t affiliated with or endorsed by Splitwise. Details of other apps can change; check their own sites for current plans.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
