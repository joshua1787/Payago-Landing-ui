import type { Metadata } from "next"
import Link from "next/link"
import { OptimizedPicture } from "@/components/optimized-picture"
import { ArrowLeft, Clock, Calendar } from "lucide-react"
import { SiteNav } from "@/components/site/site-nav"
import { BlogCta } from "@/components/site/blog-cta"
import { SiteFooter } from "@/components/site/site-footer"

export const metadata: Metadata = {
    title: "How to Split Travel Costs in a Group (Without the Drama)",
    description: "The fairest ways to split group travel costs in 2026 — from flights and hotels to activities and dinners. Why equal splits cause fights, and how PayaGo keeps each person's share coordinated.",
    openGraph: {
        title: "How to Split Travel Costs in a Group (Without the Drama) | PayaGo Blog",
        description: "The fairest ways to split group travel costs — and why equal splits cause more arguments than you'd expect.",
        url: "https://payago.in/blog/how-to-split-travel-costs",
        type: "article",
        images: [
            {
                url: "https://payago.in/og/blog-how-to-split-travel-costs.jpg",
                width: 1200,
                height: 630,
                alt: "PayaGo: split bills with friends",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "How to split travel costs",
        description: "Simple ways to keep group trip budgets visible and fair.",
        images: ["https://payago.in/og/blog-how-to-split-travel-costs.jpg"],
    },
    alternates: { canonical: "https://payago.in/blog/how-to-split-travel-costs" },
}

const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How to Split Travel Costs in a Group (Without the Drama)",
    datePublished: "2026-03-05",
    author: { "@type": "Organization", name: "PayaGo" },
    publisher: { "@type": "Organization", name: "PayaGo", logo: { "@type": "ImageObject", url: "https://payago.in/icon.svg" } },
    url: "https://payago.in/blog/how-to-split-travel-costs",
}

const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://payago.in" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://payago.in/blog" },
        { "@type": "ListItem", position: 3, name: "How To Split Travel Costs", item: "https://payago.in/blog/how-to-split-travel-costs" },
    ],
}

export default function BlogPost() {
    return (
        <main className="min-h-screen bg-white">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <SiteNav />
            <div className="max-w-3xl mx-auto px-6 pt-16 pb-24">
                <div className="mb-3">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full text-[#0F8F6E] bg-[#4AD7A2]/10 border border-[#4AD7A2]/30">Group Travel Tips</span>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400 mb-8">
                    <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /><time dateTime="2026-03-05">March 5, 2026</time></span>
                    <span className="w-1 h-1 rounded-full bg-white/20" />
                    <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />6 min read</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-10 leading-tight text-slate-900">
                    How to Split Travel Costs in a Group (Without the Drama)
                </h1>
                <div className="rounded-2xl overflow-hidden mb-12 aspect-video bg-slate-100 border border-slate-100">
                    <OptimizedPicture src="/images/travel-friends.webp" alt="Group of friends travelling together" imgClassName="w-full h-full object-cover" />
                </div>
                <div className="space-y-8 text-[#3A3A3C] leading-relaxed text-lg">
                    <p>
                        Money is the number one cause of group travel conflict. Not the accommodation, not the flight times, not even the itinerary disagreements. It&apos;s the money. Specifically: who paid what, who owes what, and the slow build of resentment when one person consistently picks up tabs and never quite gets fully paid back.
                    </p>
                    <p>
                        Here&apos;s a guide to how group travel costs actually break down, which splitting methods work, and why the traditional &ldquo;one person pays then everyone Venmos them&rdquo; approach creates more problems than it solves.
                    </p>

                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">The cost categories and where fights happen</h2>
                    <p>Group travel costs fall into three categories with very different splitting dynamics:</p>
                    <div className="grid md:grid-cols-3 gap-4 my-6">
                        {[
                            { cat: "Fixed shared costs", examples: "Flights, hotel, hired transfers, group tour bookings", issue: "Easy to split equally — but only if everyone agrees on the options before booking." },
                            { cat: "Variable shared costs", examples: "Group dinners, shared taxis, group activities", issue: "These feel equal but often aren't. The person who orders water pays the same as the person who had three cocktails." },
                            { cat: "Individual costs", examples: "Personal activities, solo meals, personal shopping", issue: "Should never be pooled. These are the hidden source of most conflicts — the person who didn't go to the museum shouldn't pay for it." },
                        ].map((item) => (
                            <div key={item.cat} className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                                <div className="text-slate-900 font-semibold text-sm mb-2">{item.cat}</div>
                                <div className="text-slate-500 text-xs mb-2">{item.examples}</div>
                                <div className="text-[#FF6B6B] text-xs leading-relaxed">{item.issue}</div>
                            </div>
                        ))}
                    </div>

                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">The 4 methods — ranked by fairness</h2>
                    <div className="space-y-4">
                        {[
                            { rank: "Best", method: "Log every cost as it happens, in one shared place", detail: "Each person adds what they pay, the moment they pay it, and everyone sees their running share. At the end, the app works out the fewest payments to settle up. This is how PayaGo works.", color: "#4AD7A2" },
                            { rank: "Good", method: "Splitwise / Tricount app tracking", detail: "Works well for trips where costs are genuinely variable. Track everything, settle at the end. Main downside: someone still has to front the costs.", color: "#0B766F" },
                            { rank: "OK", method: "Rotating who pays", detail: "Each person pays for one dinner, one activity etc. Works in practice if the amounts are similar, but breaks down with big-ticket items like boat charters.", color: "#0B766F" },
                            { rank: "Avoid", method: "One person pays everything, gets paid back", detail: "This is how most groups default — and it's the worst option. The payer takes on financial risk, the stress of chasing people, and often loses money when someone inevitably shorts them.", color: "#FF6B6B" },
                        ].map((item) => (
                            <div key={item.rank} className="flex gap-4 p-5 rounded-xl bg-slate-50 border border-slate-100">
                                <span className="text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0 h-fit" style={{ color: item.color, background: item.color + "20" }}>{item.rank}</span>
                                <div>
                                    <div className="text-slate-900 font-semibold text-sm mb-1">{item.method}</div>
                                    <div className="text-slate-500 text-sm leading-relaxed">{item.detail}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">The conversation to have before the trip</h2>
                    <p>Most group travel money conflicts are preventable with one honest conversation before anyone books anything. The four questions to agree on:</p>
                    <div className="space-y-3 my-6">
                        {[
                            "What's the actual budget? (Be specific: £400 per person total, not 'medium budget')",
                            "Who's paying what upfront, and what's the repayment timeline? (Within 48 hours, not 'whenever')",
                            "Are we splitting everything equally or by what each person did/ordered?",
                            "What happens if someone needs to drop out after booking?",
                        ].map((q, i) => (
                            <div key={i} className="flex items-start gap-3 text-slate-600 text-sm">
                                <span className="w-5 h-5 rounded-full bg-[#0B766F]/20 flex items-center justify-center flex-shrink-0 text-[#0B766F] text-xs font-bold mt-0.5">{i + 1}</span>
                                {q}
                            </div>
                        ))}
                    </div>

                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">How PayaGo keeps it fair</h2>
                    <p>
                        Make a group for the trip and add each cost as it happens: type &ldquo;dinner 84&rdquo;, say it out loud, scan the receipt or paste a delivery order. Split each one equally, by shares, by exact amounts or item by item, so the person who only had water doesn&apos;t pay for the cocktails.
                    </p>
                    <p>
                        Everyone sees their running share. At the end, PayaGo works out the fewest payments to settle up, and each person marks theirs paid. Nobody has to be the default trip banker.
                    </p>

                    <BlogCta />
                </div>
            </div>
            <SiteFooter />
        </main>
    )
}
