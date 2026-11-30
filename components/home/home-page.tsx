import Link from "next/link"

import { HomeNav } from "@/components/home/home-nav"
import { ReceiptHero } from "@/components/home/receipt-hero"
import { WhySwitch } from "@/components/home/why-switch"
import { Proof } from "@/components/home/proof"
import { PersonalMoney } from "@/components/home/personal-money"
import { AskPayaGo } from "@/components/home/ask-payago"
import { StickyCta } from "@/components/home/sticky-cta"
import { AddAnyWay } from "@/components/home/add-any-way"
import { SplitAnyWay } from "@/components/home/split-any-way"
import { SettleUp } from "@/components/home/settle-up"
import { HomeFaq } from "@/components/home/home-faq"
import { APP_STORE_URL, PLAY_URL } from "@/lib/local-money"
import { SiteFooter } from "@/components/site/site-footer"

const APP_URL = "https://app.payago.in"

const TRUST: { title: string; body: string; link?: { href: string; text: string } }[] = [
  {
    title: "PayaGo never holds your money.",
    body: "It works out who owes whom. You pay each other the way you already do, and mark it paid.",
  },
  {
    title: "We don't sell your data.",
    body: "That's written into our privacy policy, along with what we keep and why.",
    link: { href: "/privacy/", text: "Read the privacy policy" },
  },
  {
    title: "AI reads. PayaGo counts.",
    body: "AI understands what you type, say, scan or ask. Totals and who owes what are always worked out by the app, so the numbers are exact.",
  },
  {
    title: "A registered UK company.",
    body: "PayaGo Ltd, England and Wales, company 16971574. Your data is protected under UK GDPR.",
    link: { href: "https://find-and-update.company-information.service.gov.uk/company/16971574", text: "See us on Companies House" },
  },
]

export function HomePage() {
  return (
    <div className="min-h-screen bg-[#FBFBFD]">
      <HomeNav appUrl={APP_URL} />
      <main className="pg-flush">
        <ReceiptHero />
        <WhySwitch />
        <AddAnyWay />
        <SplitAnyWay />
        <SettleUp />
        <PersonalMoney />
        <AskPayaGo />
        <Proof />

        <section className="bg-[#FBFBFD] px-6 pb-4 pt-24 text-center">
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-semibold tracking-[-0.035em] text-black">There&apos;s plenty more.</h2>
          <p className="mx-auto mt-4 max-w-[32rem] text-[17px] leading-[1.5] text-[#6E6E73]">Group types, meal polls, the trip kitty, Can I buy this, your money cat, Family Map and more.</p>
          <Link href="/features/" className="mt-6 inline-block rounded-full border border-black/15 px-6 py-3 font-display text-[16px] font-semibold text-black hover:bg-black/[0.04]">See every feature</Link>
        </section>

        <section className="border-t border-black/[0.06] bg-white px-6 py-28 lg:py-40">
          <div className="mx-auto max-w-6xl">
            <h2 className="max-w-3xl font-display text-[clamp(2.6rem,6.5vw,5.5rem)] font-semibold leading-[1] tracking-[-0.04em] text-black">
              Your money stays yours.
            </h2>
            <div className="mt-16 grid gap-x-16 gap-y-12 md:grid-cols-2">
              {TRUST.map((point) => (
                <div key={point.title} className="border-t border-black/10 pt-6">
                  <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-black">{point.title}</h3>
                  <p className="mt-2 max-w-[30rem] text-[17px] leading-[1.55] text-[#6E6E73]">{point.body}</p>
                  {point.link && (
                    <Link href={point.link.href} className="mt-3 inline-block text-[16px] font-medium text-[#0B766F] hover:underline underline-offset-4">
                      {point.link.text}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <HomeFaq />

        <section data-nav="dark" className="bg-black px-6 py-32 text-center text-white lg:py-44">
          <h2 className="mx-auto max-w-4xl font-display text-[clamp(2.8rem,7.5vw,6.5rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
            Start with your next shared bill.
          </h2>
          <p className="mx-auto mt-6 max-w-[30rem] text-[clamp(1.1rem,1.8vw,1.35rem)] text-[#A1A1A6]">Free on iPhone, Android and the web. No card needed.</p>
          <div className="mx-auto mt-12 hidden w-fit items-center gap-5 rounded-[26px] bg-white/[0.06] p-4 pr-7 text-left ring-1 ring-white/10 lg:flex">
            {/* eslint-disable-next-line @next/next/no-img-element -- static QR code */}
            <img src="/get-app-qr.svg" alt="QR code that opens PayaGo on your phone" width={112} height={112} className="h-28 w-28 rounded-[14px] bg-white p-2" />
            <div>
              <p className="font-display text-[20px] font-semibold">Scan to get PayaGo</p>
              <p className="mt-1 max-w-[15rem] text-[15px] text-[#A1A1A6]">Point your phone camera here. It opens the right store for your phone.</p>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={APP_URL} className="rounded-full bg-[#0B766F] px-8 py-4 font-display text-[17px] font-semibold text-white transition-colors hover:bg-[#0E8F86] focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
              Start free
            </a>
            <a href={APP_STORE_URL} className="rounded-full border border-white/25 px-7 py-4 font-display text-[17px] font-semibold text-white transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
              App Store
            </a>
            <a href={PLAY_URL} className="rounded-full border border-white/25 px-7 py-4 font-display text-[17px] font-semibold text-white transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
              Google Play
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
      <StickyCta />
    </div>
  )
}
