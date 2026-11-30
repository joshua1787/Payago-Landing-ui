import type { Metadata } from "next"
import Link from "next/link"

import { SiteFooter } from "@/components/site/site-footer"
import { SiteNav } from "@/components/site/site-nav"
import { APP_URL, Closing, ItemGrid, PageHero, Section, primaryLink, quietLink } from "@/components/site/page-parts"

const title = "About: PayaGo"
const description = "Why we're building PayaGo: from a group trip that never got planned to one app for the money you share, the money you spend and the trips you save it for."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://payago.in/about" },
  openGraph: { title, description, url: "https://payago.in/about", type: "website", images: ["https://payago.in/og/about.jpg"] },
  twitter: { card: "summary_large_image", title, description, images: ["https://payago.in/og/about.jpg"] },
}

const BELIEFS = [
  { title: "Type it, don't file it", body: "If adding an expense takes more than a message, people stop doing it. So it takes a message." },
  { title: "AI reads, the app counts", body: "AI helps understand what you meant. Totals and who owes what are worked out by the app." },
  { title: "Say what's real", body: "We tell you what's live and what isn't. If PayaGo doesn't know enough to answer, it says so." },
]

const STORY = [
  { when: "2024", title: "The trip that started it", body: "Our founders tried to plan a group trip to Lisbon. Multiple chats, scattered links, spreadsheets, and weeks of back-and-forth turned a simple idea into admin." },
  { when: "2024", title: "The research", body: "We spoke to travellers about group travel. The frustration was universal: people want to go, but planning together is so painful that plans often fade out." },
  { when: "2026", title: "Live with splitting and tracking", body: "PayaGo went live with group expenses, and now your own spending too." },
  { when: "Today", title: "Free, worldwide", body: "Split bills, settle up and track your own money, free on iPhone, Android and the web, in 10 currencies." },
]

const TEAM = [
  { name: "Dickson Patrick", role: "Founder & CEO", bio: "Leads company vision, product direction, and strategic partnerships. The one who had to plan that disastrous Lisbon trip and swore there had to be a better way.", avatar: "DP" },
  { name: "Kishore Dayanithi", role: "Co-Founder & CFO", bio: "Owns financial strategy and partner relationships, including the partner-supported model behind early access planning and provider-led handoff where supported.", avatar: "KD" },
  { name: "Aravinthan", role: "Co-Founder & COO", bio: "Runs day-to-day operations and drives execution across engineering, product, and growth. Keeps the team focused on fast, useful trip planning.", avatar: "AR" },
  { name: "Joshua Veeraiah", role: "Co-Founder & CTO", bio: "Architected and built PayaGo end-to-end, solo — the AI agent, the ledger, payments, and the iOS, Android, and web apps that ship it. Turns an ambitious product vision into production code at startup speed, and doesn't stop at 'good enough.'", avatar: "JV" },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <SiteNav />
      <PageHero title="Money shouldn't be what gets in the way.">
        <p>Not between friends on a trip, not between flatmates, and not at the end of a dinner. That&apos;s why we built PayaGo.</p>
      </PageHero>
      <Section title="How we got here.">
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {STORY.map((step) => (
            <li key={step.title} className="rounded-[28px] bg-white p-7 ring-1 ring-black/[0.06]">
              <p className="font-display text-[15px] font-semibold text-[#0B766F]">{step.when}</p>
              <h3 className="mt-2 font-display text-[19px] font-semibold tracking-[-0.015em] text-black">{step.title}</h3>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-[#6E6E73]">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section title="What we believe." tone="deep">
        <ItemGrid items={BELIEFS} />
      </Section>
      <Section title="The founding team.">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((member) => (
            <div key={member.name} className="rounded-[28px] bg-white p-7 ring-1 ring-black/[0.06]">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E8F5F3] font-display text-[17px] font-semibold text-[#0B766F]">{member.avatar}</div>
              <h3 className="mt-5 font-display text-[19px] font-semibold tracking-[-0.015em] text-black">{member.name}</h3>
              <p className="mt-1 text-[14px] text-[#0B766F]">{member.role}</p>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#6E6E73]">{member.bio}</p>
            </div>
          ))}
        </div>
      </Section>
      <Closing title="Come along for the ride." />
      <SiteFooter />
    </main>
  )
}
