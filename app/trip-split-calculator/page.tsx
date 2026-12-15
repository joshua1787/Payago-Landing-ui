import type { Metadata } from "next"

import { SiteFooter } from "@/components/site/site-footer"
import { SiteNav } from "@/components/site/site-nav"
import { Section } from "@/components/site/page-parts"
import { SplitCalculator } from "@/components/site/split-calculator"
import { StoreButtons } from "@/components/site/store-buttons"

const title = "Trip split calculator: who owes whom, in the fewest payments | PayaGo"
const description =
  "Free trip expense calculator. Enter what each friend paid and see exactly who owes whom, settled in the fewest payments. Works in rupees and pounds, no sign-up."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://payago.in/trip-split-calculator" },
  openGraph: { title, description, url: "https://payago.in/trip-split-calculator", type: "website" },
}

export default function Page() {
  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      <SiteNav />
      <main>
        <section className="bg-[linear-gradient(135deg,#F0F9F7_0%,#EAF5F3_58%,#FAFAF8_100%)] px-6 pb-16 pt-[120px]">
          <div className="mx-auto max-w-7xl">
            <h1 className="max-w-[48rem] font-display text-[clamp(2.4rem,5vw,4.25rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-[#0F172A]">
              Trip split calculator.
            </h1>
            <p className="mt-5 max-w-[38rem] text-[18px] leading-[1.6] text-[#475569]">
              Enter what each person paid on the trip. You&apos;ll see who owes whom, settled in the fewest payments. Free, no sign-up.
            </p>
            <div className="mt-10">
              <SplitCalculator />
            </div>
          </div>
        </section>
        <Section title="How the fewest-payments split works." tone="deep">
          <div className="grid max-w-[44rem] gap-4 text-[17px] leading-[1.6] text-[#475569]">
            <p>Add up everything the group spent and divide by the number of people. That&apos;s each person&apos;s fair share.</p>
            <p>Anyone who paid more than their share is owed money; anyone who paid less owes it. Matching the biggest debt with the biggest credit, again and again, clears everything in as few payments as possible.</p>
            <p>On a real trip, bills don&apos;t always split equally: someone skips a dinner, someone else books the hotel. PayaGo handles that, and keeps the total up to date as the group adds bills.</p>
          </div>
          <StoreButtons />
        </Section>
      </main>
      <SiteFooter />
    </div>
  )
}
