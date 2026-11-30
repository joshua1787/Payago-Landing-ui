"use client"

import { ChevronDown } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { SiteFooter } from "@/components/site/site-footer"
import { SiteNav } from "@/components/site/site-nav"
import { Closing, PageHero } from "@/components/site/page-parts"

const FAQS = [
  {
    category: "Getting started",
    questions: [
      { q: "What is PayaGo?", a: "One free app for the money you share and the money you spend. Split trip, flat and dinner bills in a group chat, settle up with the fewest payments, and keep track of your own spending." },
      { q: "Is it free?", a: "Yes. Groups, splitting, settling up and your own spending are free, with no limit on how many bills you add. If we ever add paid extras, we'll publish the prices first." },
      { q: "What do I need to start?", a: "The app on iPhone or Android, or just a browser. Make a group and invite people with a link or a QR code. They can join in their browser too." },
      { q: "Which currencies does it work with?", a: "Ten: US, Canadian, Australian and Singapore dollars, euros, pounds, rupees, dirhams, riyals and yen. It works anywhere in the world." },
    ],
  },
  {
    category: "Splitting bills",
    questions: [
      { q: "How do I add an expense?", a: "Type it into the group chat the way you'd say it, like \"£84 dinner\". PayaGo reads it and turns it into a card everyone can see. You can also say it out loud, scan a receipt, or paste a food delivery order." },
      { q: "Does it have to split equally?", a: "No. You can split equally, by shares, in exact amounts, or item by item. Tax, tip and delivery are shared out fairly." },
      { q: "How does settling up work?", a: "PayaGo works out who owes whom in the fewest payments. You pay each other the way you normally do, and mark who has paid." },
      { q: "What if someone doesn't pay?", a: "Tap Ask for me, and the reminder comes from PayaGo, not from you." },
    ],
  },
  {
    category: "Your own money",
    questions: [
      { q: "What is Close your day?", a: "A quick way to log your spending. Paste a message from your bank, PayaGo reads the payment, and you say what it was." },
      { q: "Do you connect to my bank?", a: "No. PayaGo only reads the messages you give it. A payment only counts towards your spending once you've said what it was." },
      { q: "What is Ask PayaGo?", a: "Ask about your money in plain words, like what you spent on food this month. AI works out the question, and PayaGo adds up your real numbers, so the answer is exact." },
      { q: "What does Can I buy this? do?", a: "It gives you a straight answer based on your budget and your bills. If it doesn't know enough yet, it says so." },
    ],
  },
  {
    category: "AI and your data",
    questions: [
      { q: "Does AI decide what I owe?", a: "No. AI helps read what you typed and writes the notes you see. Totals and who owes what are worked out by PayaGo itself." },
      { q: "Do you keep my bank messages?", a: "No. PayaGo reads the payment out of the message and doesn't keep the message." },
      { q: "Do you sell my data?", a: "No. Our privacy policy sets out what we keep and why." },
      { q: "Can I delete my account?", a: "Yes, in the app. It permanently removes your profile data from PayaGo." },
    ],
  },
]

function slug(category: string) {
  return category.toLowerCase().replace(/[^a-z]+/g, "-")
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-black/[0.1]">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full items-center justify-between gap-6 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B766F]">
        <span className="font-display text-[19px] font-semibold tracking-[-0.015em] text-black">{q}</span>
        <ChevronDown aria-hidden="true" className={`h-5 w-5 flex-shrink-0 text-[#0B766F] transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <p className="max-w-[40rem] pb-6 text-[17px] leading-[1.6] text-[#6E6E73]">{a}</p>}
    </div>
  )
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.flatMap((section) =>
    section.questions.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  ),
}

export default function FAQPage() {
  return (
    <main className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SiteNav />
      <PageHero title="Questions, answered." actions={false}>
        <p>What PayaGo does, what it costs, and what it does with your data.</p>
      </PageHero>
      <section data-nav="light" className="bg-white px-6 py-16 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[220px_1fr]">
          <nav aria-label="FAQ sections" className="hidden lg:block">
            <ul className="sticky top-28 space-y-3 text-[15px] text-[#6E6E73]">
              {FAQS.map((section) => (
                <li key={section.category}>
                  <a href={`#${slug(section.category)}`} className="hover:text-black">{section.category}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="max-w-3xl space-y-14">
            {FAQS.map((section) => (
              <div key={section.category} id={slug(section.category)} className="scroll-mt-28">
                                <h2 className="mt-3 font-display text-[clamp(1.6rem,3vw,2.2rem)] font-semibold tracking-[-0.03em] text-black">{section.category}</h2>
                <div className="mt-4">
                  {section.questions.map((item) => (
                    <FaqItem key={item.q} q={item.q} a={item.a} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <p className="bg-white px-6 pb-20 text-center text-[17px] text-[#6E6E73]">
        Still have a question? <Link href="/contact/" className="font-medium text-[#0B766F] underline-offset-4 hover:underline">Contact us</Link>
      </p>
      <Closing title="Try it on your next bill." />
      <SiteFooter />
    </main>
  )
}
