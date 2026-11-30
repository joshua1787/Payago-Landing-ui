import type { Metadata } from "next"

import { LocalExample } from "@/components/site/local-example"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteNav } from "@/components/site/site-nav"
import { Closing, PageHero, Section } from "@/components/site/page-parts"

const title = "How it works: PayaGo"
const description = "How PayaGo works: make a group, add a bill any way you like, split it fairly, settle up, and keep track of your own money."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://payago.in/how-it-works" },
  openGraph: { title, description, url: "https://payago.in/how-it-works", type: "website", images: ["https://payago.in/og/home.jpg"] },
  twitter: { card: "summary_large_image", title, description, images: ["https://payago.in/og/home.jpg"] },
}

type Step = { title: string; body: string; example: string }

const STEPS: Step[] = [
  { title: "Make a group", body: "A trip, a flat, a dinner club or the family. Invite people with a link or a QR code. They can join in their browser.", example: "Flat 3B, 4 people" },
  { title: "Add a bill, any way", body: "Type it like a text, say it out loud, scan the receipt, or paste a food delivery order. It becomes a card everyone sees.", example: "£84 dinner" },
  { title: "Split it fairly", body: "Equally, by shares, by exact amounts, or item by item. Tax, tip and delivery are shared out properly.", example: "£21.00 each" },
  { title: "Settle up", body: "PayaGo works out the fewest payments. Pay the way you already do, then mark it paid and the other person confirms.", example: "Sam owes you £48.00" },
]

const MINE: Step[] = [
  { title: "Track your own spending", body: "Paste the message your bank sends, say what it was, and see what's left for today. No bank login.", example: "£24 left for today" },
  { title: "Ask PayaGo", body: "Ask in plain words, like what you spent on food this month. AI works out the question and PayaGo adds up your real numbers.", example: "£96.40 across 5 orders" },
  { title: "See your month and year", body: "Where the money went, what came in, and a short note on what changed. Download a PDF any time.", example: "Your November" },
]

function Steps({ steps, numbered = true }: { steps: Step[]; numbered?: boolean }) {
  return (
    <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step.title} className="flex flex-col rounded-[28px] bg-white p-7 ring-1 ring-black/[0.06]">
          {numbered && <p className="font-display text-[15px] font-semibold text-[#0B766F]">Step {index + 1}</p>}
          <h3 className="mt-2 font-display text-[22px] font-semibold tracking-[-0.02em] text-black">{step.title}</h3>
          <p className="mt-2.5 flex-1 text-[16px] leading-[1.55] text-[#6E6E73]">{step.body}</p>
          <p className="mt-5 rounded-2xl bg-[#F5F5F7] px-4 py-3 font-display text-[15px] font-semibold text-black"><LocalExample text={step.example} /></p>
        </li>
      ))}
    </ol>
  )
}

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen">
      <SiteNav />
      <PageHero title="How PayaGo works.">
        <p>Four steps for any shared bill, and a few more for your own money. You type what you&apos;d say, and PayaGo does the maths.</p>
      </PageHero>
      <Section title="Shared bills, in four steps." tone="deep">
        <Steps steps={STEPS} />
      </Section>
      <Section title="Your own money, alongside." intro="The same app keeps track of what you spend on your own.">
        <div className="[&_ol]:lg:grid-cols-3">
          <Steps steps={MINE} numbered={false} />
        </div>
      </Section>
      <Closing title="Try it on your next bill." />
      <SiteFooter />
    </main>
  )
}
