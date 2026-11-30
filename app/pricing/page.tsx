import type { Metadata } from "next"

import { SiteFooter } from "@/components/site/site-footer"
import { SiteNav } from "@/components/site/site-nav"
import { Closing, PageHero, Section } from "@/components/site/page-parts"

const title = "Pricing: PayaGo"
const description = "PayaGo is free. Groups, splitting, settling up, your own spending and Ask PayaGo, with no limit on how many bills you add."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://payago.in/pricing" },
  openGraph: { title, description, url: "https://payago.in/pricing", type: "website", images: ["https://payago.in/og/home.jpg"] },
  twitter: { card: "summary_large_image", title, description, images: ["https://payago.in/og/home.jpg"] },
}

const FREE = [
  "Unlimited groups and bills",
  "Type it, say it, scan it or paste an order",
  "Split equally, by shares, exact or item by item",
  "Settle up, with the fewest payments",
  "Your own spending and Close your day",
  "Ask PayaGo and Can I buy this?",
  "Your month, your year and PDF statements",
  "10 currencies, on iPhone, Android and the web",
]

export default function PricingPage() {
  return (
    <main className="min-h-screen">
      <SiteNav />
      <PageHero title="Free. Really.">
        <p>No card, no plan to choose and no daily limit. Everything PayaGo does today is free.</p>
      </PageHero>
      <Section title="Everything, for free." tone="deep">
        <div className="rounded-[32px] bg-white p-8 ring-1 ring-black/[0.06] sm:p-12">
          <p className="font-display text-[clamp(3.4rem,9vw,6rem)] font-semibold leading-none tracking-[-0.05em] text-black">Free</p>
          <p className="mt-3 text-[17px] text-[#6E6E73]">For you and everyone in your groups.</p>
          <ul className="mt-10 grid gap-x-10 gap-y-4 text-[17px] text-black sm:grid-cols-2">
            {FREE.map((item) => (
              <li key={item} className="flex items-start gap-3 border-t border-black/[0.08] pt-4">
                <span aria-hidden="true" className="mt-[3px] text-[#0B766F]">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-8 max-w-[40rem] text-[16px] leading-[1.55] text-[#6E6E73]">
          If we ever add paid extras, we&apos;ll publish the prices before they open, and what you use today stays free. We don&apos;t sell your data.
        </p>
      </Section>
      <Closing title="Start with your next shared bill." />
      <SiteFooter />
    </main>
  )
}
