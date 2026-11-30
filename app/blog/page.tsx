import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SiteNav } from "@/components/site/site-nav"
import { SiteFooter } from "@/components/site/site-footer"
import { Closing, PageHero } from "@/components/site/page-parts"

export const metadata: Metadata = {
    title: "Travel Blog — Group Trip Tips, AI Travel Guides & Destination Inspiration",
    description: "Guides for splitting costs fairly on group trips, in shared flats and between friends, plus group trip budgets for popular cities.",
    openGraph: {
        title: "PayaGo Travel Blog — Group Trip Tips & Destination Guides",
        description: "Guides for splitting costs fairly on group trips, in shared flats and between friends, plus group trip budgets for popular cities.",
        url: "https://payago.in/blog",
        type: "website",
        images: [
            {
                url: "https://payago.in/og/blog.jpg",
                width: 1200,
                height: 630,
                alt: "PayaGo AI Group Travel Planning",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "PayaGo travel planning blog",
        description: "Practical guides to splitting costs, group budgets and city trips.",
        images: ["https://payago.in/og/blog.jpg"],
    },
    alternates: {
        canonical: "https://payago.in/blog",
    },
}

const articles = [
    {
        title: "The 5 Best European Cities for Group Travel in 2026",
        date: "February 12, 2026",
        dateISO: "2026-02-12",
        readTime: "7 min",
        excerpt: "Barcelona, Lisbon, Prague, Amsterdam, Budapest — ranked by walkability, group activities, accommodation value, and how easy they are to coordinate. With example budget ranges.",
        slug: "best-european-cities-group-travel",
        category: "Destination Guides",
        categoryColor: "#0B766F",
    },
    {
        title: "How to Split Travel Costs in a Group (Without the Drama)",
        date: "March 5, 2026",
        dateISO: "2026-03-05",
        readTime: "6 min",
        excerpt: "Money is the #1 cause of group travel conflict. Here are the 4 methods for splitting costs ranked by fairness — and why the most common approach is the worst one.",
        slug: "how-to-split-travel-costs",
        category: "Group Travel Tips",
        categoryColor: "#4AD7A2",
    },
    {
        title: "Tokyo Group Trip Itinerary: 7 Days, Budget Ranges & Insider Tips",
        date: "March 8, 2026",
        dateISO: "2026-03-08",
        readTime: "6 min",
        excerpt: "Everything you need to plan a Tokyo group trip: day-by-day itinerary, budget breakdown (£620–980/person), transport guide, and must-book experiences.",
        slug: "group-travel-tokyo-itinerary",
        category: "Destination Guides",
        categoryColor: "#0B766F",
    },
    {
        title: "Barcelona Group Trip: What It Can Cost in 2026",
        date: "March 12, 2026",
        dateISO: "2026-03-12",
        readTime: "6 min",
        excerpt: "Example Barcelona budget ranges in 2026: flights, hotels by neighbourhood, food budgets, and activities. With a sample 5-day budget breakdown for a group of 6.",
        slug: "barcelona-group-trip-budget",
        category: "Destination Guides",
        categoryColor: "#0B766F",
    },
    {
        title: "Why We Built PayaGo",
        date: "February 8, 2026",
        dateISO: "2026-02-08",
        readTime: "4 min",
        excerpt: "A week-long Italy trip with five friends turned into weeks of chaos. That frustration became a product. Here's the full story.",
        slug: "why-we-built-payago",
        category: "Company",
        categoryColor: "#4AD7A2",
    },
]

const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "PayaGo Travel Blog",
    description: "Group travel tips, AI travel planning guides, and destination inspiration from the PayaGo team.",
    url: "https://payago.in/blog",
    publisher: {
        "@type": "Organization",
        name: "PayaGo",
        url: "https://payago.in",
    },
}

export default function BlogIndex() {
    return (
        <main className="min-h-screen bg-white">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
            />
            <SiteNav />
            <PageHero title="The PayaGo blog." actions={false}>
                <p>Guides to splitting costs fairly, on trips, in shared flats and between friends.</p>
            </PageHero>
            <section data-nav="light" className="bg-white px-6 pb-24">
                <div className="mx-auto max-w-4xl divide-y divide-black/[0.08] border-y border-black/[0.08]">
                    {articles.map((article) => (
                        <Link key={article.slug} href={`/blog/${article.slug}`} className="group block py-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B766F]">
                            <p className="flex flex-wrap items-center gap-3 text-[14px] text-[#86868B]">
                                <span className="font-medium text-[#0B766F]">{article.category}</span>
                                <time dateTime={article.dateISO}>{article.date}</time>
                                <span>{article.readTime} read</span>
                            </p>
                            <h2 className="mt-3 font-display text-[clamp(1.6rem,3.4vw,2.4rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-black group-hover:text-[#0B766F]">{article.title}</h2>
                            <p className="mt-3 max-w-2xl text-[17px] leading-[1.55] text-[#6E6E73]">{article.excerpt}</p>
                            <p className="mt-5 flex items-center gap-2 text-[16px] font-medium text-[#0B766F]">Read the guide <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></p>
                        </Link>
                    ))}
                </div>
            </section>
            <Closing title="Split your next trip, free." />
            <SiteFooter />
        </main>
    )
}
