import type { Metadata } from "next"
import Link from "next/link"
import { OptimizedPicture } from "@/components/optimized-picture"
import { ArrowLeft, Clock, Calendar } from "lucide-react"
import { SiteNav } from "@/components/site/site-nav"
import { BlogCta } from "@/components/site/blog-cta"
import { SiteFooter } from "@/components/site/site-footer"

export const metadata: Metadata = {
    title: "Why We Built PayaGo — The Founding Story",
    description: "A week-long Italy trip with five friends turned into weeks of chaos. That frustration became a product. Here's the full story of why PayaGo exists.",
    openGraph: {
        title: "Why We Built PayaGo — The Founding Story | PayaGo Blog",
        description: "A week-long Italy trip with five friends turned into weeks of chaos. That frustration became a product.",
        url: "https://payago.in/blog/why-we-built-payago",
        type: "article",
        images: [
            {
                url: "https://payago.in/og/blog-why-we-built-payago.jpg",
                width: 1200,
                height: 630,
                alt: "PayaGo: split bills with friends",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Why we built PayaGo",
        description: "The group-trip chaos that turned into an AI planning product.",
        images: ["https://payago.in/og/blog-why-we-built-payago.jpg"],
    },
    alternates: {
        canonical: "https://payago.in/blog/why-we-built-payago",
    },
}

const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Why We Built PayaGo",
    description: "A week-long Italy trip with five friends turned into weeks of chaos. That frustration became a product.",
    datePublished: "2026-02-08",
    dateModified: "2026-02-08",
    author: { "@type": "Organization", name: "PayaGo" },
    publisher: {
        "@type": "Organization",
        name: "PayaGo",
        logo: { "@type": "ImageObject", url: "https://payago.in/icon.svg" },
    },
    url: "https://payago.in/blog/why-we-built-payago",
}

const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://payago.in" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://payago.in/blog" },
        { "@type": "ListItem", position: 3, name: "Why We Built Payago", item: "https://payago.in/blog/why-we-built-payago" },
    ],
}

export default function BlogPost() {
    return (
        <main className="min-h-screen bg-white">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            <SiteNav />

            <div className="max-w-3xl mx-auto px-6 pt-16 pb-24">
                <div className="mb-3">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full text-[#0F8F6E] bg-[#4AD7A2]/10 border border-[#4AD7A2]/30">
                        Company
                    </span>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400 mb-8">
                    <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <time dateTime="2026-02-08">February 8, 2026</time>
                    </span>
                    <span className="w-1 h-1 rounded-full bg-white/20" />
                    <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        4 min read
                    </span>
                </div>

                <h1 className="text-4xl md:text-5xl font-bold mb-10 leading-tight text-slate-900">
                    Why We Built PayaGo
                </h1>

                <div className="rounded-2xl overflow-hidden mb-12 aspect-video bg-slate-100 border border-slate-100">
                    <OptimizedPicture src="/luxury-travel-destination-aerial-view-of-tropical-.webp" alt="Group travel inspiration — what PayaGo makes possible" imgClassName="w-full h-full object-cover" />
                </div>

                <div className="space-y-8 text-[#3A3A3C] leading-relaxed text-lg">
                    <p>
                        Every product starts with a frustration. For us, it was planning a week-long trip to Lisbon with eight friends.
                    </p>

                    <p>
                        What should have been exciting turned into three weeks of chaos. Someone made a Google Doc. Someone else started a WhatsApp poll. A third person dropped a spreadsheet with hotels sorted by price. Nobody agreed on dates. Two people went quiet for a week. By the time we had a rough plan, half the original hotel options had sold out.
                    </p>

                    <p>
                        We went on the trip. It was brilliant. But the planning nearly killed it before it started.
                    </p>

                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">The problem wasn&apos;t a lack of tools</h2>

                    <p>
                        Google Flights existed for flight comparisons. Hotel sites for accommodation. TripAdvisor for reviews. Notion for organizing everything. WhatsApp for the group chat. The tools existed — the problem was that planning a real trip required jumping between six or seven different platforms, manually copying information across them, and somehow keeping a group of eight people aligned through it all.
                    </p>

                    <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 my-8">
                        <div className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-4">What planning a group trip actually looks like</div>
                        <div className="space-y-3">
                            {[
                                { time: "Week 1", event: "Someone suggests dates. Three people can't make it. New dates proposed." },
                                { time: "Week 2", event: "Google Doc created. Hotels researched. Flights compared across 4 tabs." },
                                { time: "Week 3", event: "Two people go silent. Two people can't agree on the hotel budget." },
                                { time: "Week 4", event: "Compromise reached. Original hotel sold out. Back to square one." },
                                { time: "Week 5", event: "Final plan agreed. One person still hasn't confirmed flights." },
                                { time: "Week 6", event: "Everyone finally booked. Trip is in 3 days." },
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-4 text-sm">
                                    <span className="text-[#0B766F] font-semibold flex-shrink-0 w-14">{item.time}</span>
                                    <span className="text-slate-600">{item.event}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">The travel industry had solved booking. Not planning.</h2>

                    <p>
                        Every platform in the travel space had optimised for the transaction: click here to book a hotel, click here to buy a flight. None of them had solved the 15 hours of research, coordination, and decision-making that happens before anyone clicks &ldquo;confirm purchase.&rdquo;
                    </p>

                    <p>
                        That gap — between &ldquo;we should go somewhere&rdquo; and &ldquo;everything is booked&rdquo; — was completely unaddressed. It was assumed to be a human problem, a coordination problem, an inherently messy process.
                    </p>

                    <p>
                        We didn&apos;t think it had to be.
                    </p>

                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">What we built</h2>

                    <p>
                        We started with the part that causes the most friction: the money. PayaGo is one free app where a group adds what it spends, as it happens, and everyone can see exactly where they stand.
                    </p>

                    <div className="grid sm:grid-cols-2 gap-4 my-8">
                        {[
                            { step: "01", title: "Make a group", desc: "For the trip, the flat or the dinner club. Friends join from a link, even in their browser." },
                            { step: "02", title: "Add it any way", desc: "Type it like a text, say it out loud, scan the receipt or paste a delivery order." },
                            { step: "03", title: "Split it fairly", desc: "Equally, by shares, by exact amounts or item by item. Tax, tip and delivery shared properly." },
                            { step: "04", title: "Settle up", desc: "PayaGo works out the fewest payments. Everyone pays their way and marks it paid." },
                        ].map((item) => (
                            <div key={item.step} className="p-5 rounded-xl bg-slate-50 border border-slate-100">
                                <div className="text-[#0B766F] font-black text-2xl mb-2">{item.step}</div>
                                <div className="text-slate-900 font-semibold mb-1">{item.title}</div>
                                <div className="text-slate-500 text-sm leading-relaxed">{item.desc}</div>
                            </div>
                        ))}
                    </div>

                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">Who we&apos;re building for</h2>

                    <p>
                        Extraordinary travel shouldn&apos;t require a travel agent, a free weekend to plan, or one person willing to do all the work while everyone else benefits from it. It should be accessible to anyone who can say &ldquo;I want to go somewhere.&rdquo;
                    </p>


                    <p>
                        PayaGo is live today for splitting bills and tracking your own money, free on iPhone, Android and the web. We&apos;re not building another app that lives in a folder you never open — we&apos;re building the one your group actually uses.
                    </p>

                    <BlogCta />
                </div>
            </div>

            <SiteFooter />
        </main>
    )
}
