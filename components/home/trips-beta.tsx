"use client"

import Link from "next/link"
import { useEffect, useState, type ReactNode } from "react"
import { BedDouble, CarFront, Plane, Receipt, Smartphone, Sparkles } from "lucide-react"

import { useMarket } from "@/lib/market"

// The beta, shown as one example trip from a sentence to a boarding pass. Everything on the
// right is an example, and says so. The providers come from the code that does the booking.

type Money = (n: number) => string

type Stage = {
  id: string
  label: string
  icon: typeof Plane
  title: string
  body: string
  partner: string
  visual: (m: Money, india: boolean) => ReactNode
}

const wrap = "rounded-[28px] border border-white/10 bg-[#121c19] p-6 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)] sm:p-8"
const tag = "text-[12px] font-medium uppercase tracking-[0.06em] text-white/45"

function Row({ left, right, sub }: { left: string; right?: string; sub?: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-t border-white/10 py-3.5 first:border-t-0 first:pt-0 last:pb-0">
      <div>
        <p className="text-[16px] font-medium text-white">{left}</p>
        {sub && <p className="mt-0.5 text-[13px] text-white/55">{sub}</p>}
      </div>
      {right && <p className="shrink-0 text-[16px] font-medium text-[#6FE3D4]">{right}</p>}
    </div>
  )
}

const STAGES: Stage[] = [
  {
    id: "plan",
    label: "Plan",
    icon: Sparkles,
    title: "Say the trip. Get three plans.",
    body: "Type or say where, your budget and who's going. AI plans it three ways, and you change anything until it suits the group.",
    partner: "AI planning, with live places and weather",
    visual: (m) => (
      <div className={wrap}>
        <p className={tag}>You said</p>
        <p className="mt-2 rounded-2xl bg-white/[0.06] px-4 py-3.5 text-[18px] leading-snug text-white">5 days in Lisbon for 4 friends, around {m(800)} each</p>
        <p className={`${tag} mt-6`}>Pick a plan</p>
        <div className="mt-2 grid grid-cols-3 gap-3">
          {[
            ["Basic", m(540), false],
            ["Standard", m(720), true],
            ["Premium", m(1150), false],
          ].map(([name, price, on]) => (
            <div key={String(name)} className={`rounded-2xl border p-4 ${on ? "border-[#6FE3D4] bg-[#6FE3D4]/10" : "border-white/10 bg-white/[0.03]"}`}>
              <p className="text-[14px] text-white/70">{String(name)}</p>
              <p className="mt-1 font-display text-[22px] font-semibold text-white">{String(price)}</p>
              <p className="text-[12px] text-white/50">each</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "fly",
    label: "Fly",
    icon: Plane,
    title: "Flights, booked in the app.",
    body: "Search real flights and book them without leaving the trip. The cost drops straight into the group.",
    partner: "Flights through Duffel",
    visual: (m, india) => (
      <div className={wrap}>
        <div className="flex items-center justify-between">
          <p className={tag}>Boarding pass · example</p>
          <p className="text-[13px] text-white/55">Fri 6 Jun</p>
        </div>
        <div className="mt-6 flex items-center justify-between gap-3">
          <div>
            <p className="font-display text-[44px] font-semibold leading-none text-white">{india ? "DEL" : "LHR"}</p>
            <p className="mt-1 text-[14px] text-white/55">{india ? "Delhi" : "London"} · 07:40</p>
          </div>
          <div className="flex flex-1 items-center gap-2 text-white/40">
            <span className="h-px flex-1 border-t border-dashed border-white/30" />
            <Plane className="h-5 w-5 rotate-90 text-[#6FE3D4]" aria-hidden="true" />
            <span className="h-px flex-1 border-t border-dashed border-white/30" />
          </div>
          <div className="text-right">
            <p className="font-display text-[44px] font-semibold leading-none text-white">LIS</p>
            <p className="mt-1 text-[14px] text-white/55">Lisbon · 10:20</p>
          </div>
        </div>
        <div className="mt-7 grid grid-cols-3 gap-4 border-t border-dashed border-white/15 pt-5 text-[14px]">
          <div><p className={tag}>Travellers</p><p className="mt-1 text-white">4</p></div>
          <div><p className={tag}>Fare</p><p className="mt-1 text-white">{m(210)} each</p></div>
          <div><p className={tag}>Total</p><p className="mt-1 text-white">{m(840)}</p></div>
        </div>
      </div>
    ),
  },
  {
    id: "stay",
    label: "Stay",
    icon: BedDouble,
    title: "Hotels with live prices.",
    body: "See what's actually available for your dates and group size, priced per night, and book it with the rest of the trip.",
    partner: "Hotels through LiteAPI",
    visual: (m) => (
      <div className={`${wrap} overflow-hidden !p-0`}>
        <div className="h-40 bg-[linear-gradient(135deg,#1c5d57_0%,#2a8f84_45%,#f0c27a_100%)]" aria-hidden="true" />
        <div className="p-6 sm:p-8">
          <p className={tag}>Stay · example</p>
          <p className="mt-2 font-display text-[24px] font-semibold text-white">A room in Alfama, for four</p>
          <p className="mt-1 text-[14px] text-white/55">4 nights · Fri 6 Jun to Tue 10 Jun</p>
          <div className="mt-6 flex items-end justify-between border-t border-white/10 pt-5">
            <div><p className="font-display text-[30px] font-semibold text-white">{m(96)}</p><p className="text-[13px] text-white/55">per night, each</p></div>
            <p className="text-[15px] text-[#6FE3D4]">Live availability</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "move",
    label: "Move",
    icon: CarFront,
    title: "Getting around, sorted.",
    body: "A driver waiting at arrivals, a car for the week, a train between cities and a ride to dinner, all booked in the same place.",
    partner: "Transfers and car hire through Mozio · trains through AllAboard · rides through Uber",
    visual: (m) => (
      <div className={wrap}>
        <p className={`${tag} mb-4`}>On the ground · example</p>
        <Row left="Airport pickup" sub="Driver meets you at arrivals · LIS Terminal 1" right={m(60)} />
        <Row left="Train, Lisbon to Porto" sub="2h 50 · Sat 7 Jun" right={m(120)} />
        <Row left="Car for the week" sub="Compact, 4 seats" right={m(180)} />
        <Row left="Ride to dinner" sub="Pick-up at the hotel" right={m(14)} />
      </div>
    ),
  },
  {
    id: "connect",
    label: "Connect",
    icon: Smartphone,
    title: "Data before you land.",
    body: "Pick an eSIM for where you're going and it's ready on arrival. No hunting for a shop, no roaming bill.",
    partner: "eSIM through Airalo",
    visual: (m) => (
      <div className={wrap}>
        <div className="flex items-center justify-between">
          <p className={tag}>eSIM · example</p>
          <p className="rounded-full bg-[#6FE3D4]/15 px-3 py-1 text-[13px] text-[#6FE3D4]">Ready on arrival</p>
        </div>
        <p className="mt-5 font-display text-[40px] font-semibold leading-none text-white">Portugal</p>
        <div className="mt-6 grid grid-cols-3 gap-4 border-t border-white/10 pt-5 text-[14px]">
          <div><p className={tag}>Data</p><p className="mt-1 text-white">5 GB</p></div>
          <div><p className={tag}>Lasts</p><p className="mt-1 text-white">7 days</p></div>
          <div><p className={tag}>Price</p><p className="mt-1 text-white">{m(9)}</p></div>
        </div>
      </div>
    ),
  },
  {
    id: "split",
    label: "Split",
    icon: Receipt,
    title: "Every booking becomes a card.",
    body: "Each booking lands in the group chat and splits the way your everyday bills do. PayaGo works out who owes whom in the fewest payments.",
    partner: "Payments through Stripe",
    visual: (m) => (
      <div className={wrap}>
        <p className={`${tag} mb-4`}>Group chat · example</p>
        <Row left="Flights" sub="Split 4 ways" right={`${m(210)} each`} />
        <Row left="Stay" sub="Split 4 ways" right={`${m(384)} total`} />
        <Row left="Transfers and train" sub="Split 4 ways" right={`${m(45)} each`} />
        <div className="mt-5 rounded-2xl bg-[#6FE3D4]/10 px-4 py-3.5 text-[15px] text-[#6FE3D4]">3 payments settle the whole group. That&apos;s the fewest possible.</div>
      </div>
    ),
  },
]

const BUILT_ON = ["Duffel", "LiteAPI", "AllAboard", "Mozio", "Airalo", "Uber", "Stripe"]

export function TripsBeta() {
  const [market] = useMarket()
  const india = market.id === "in"
  const m: Money = (n) => (india ? "₹" + (n * 100).toLocaleString("en-IN") : "£" + n.toLocaleString("en-GB"))
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const [hover, setHover] = useState(false)

  useEffect(() => {
    if (!auto || hover) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => setActive((a) => (a + 1) % STAGES.length), 6500)
    return () => window.clearInterval(id)
  }, [auto, hover])

  const stage = STAGES[active]

  return (
    <section id="chapter-guide" className="relative overflow-hidden bg-[#0C1311] px-6 py-24 text-white lg:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-[#0B766F]/25 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl">
        <p className="inline-flex items-center gap-2 rounded-full border border-[#6FE3D4]/40 px-3 py-1 text-[13px] font-medium text-[#6FE3D4]">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#6FE3D4]" />
          In beta testing
        </p>
        <h2 className="mt-5 max-w-[46rem] font-display text-[clamp(2.4rem,5.4vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
          Whole trips, from a sentence to a boarding pass.
        </h2>
        <p className="mt-6 max-w-[40rem] text-[18px] leading-[1.6] text-white/70">
          Plan it, book it and split it in one place. We&apos;re testing it with a small group first, so it isn&apos;t open to everyone yet.
        </p>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
          <div>
            <div role="tablist" aria-label="One example trip, step by step" className="flex flex-wrap gap-2">
              {STAGES.map((s, i) => {
                const Icon = s.icon
                const on = i === active
                return (
                  <button
                    key={s.id}
                    role="tab"
                    id={`trip-tab-${s.id}`}
                    aria-selected={on}
                    aria-controls="trip-panel"
                    type="button"
                    onClick={() => {
                      setActive(i)
                      setAuto(false)
                    }}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[15px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6FE3D4] ${
                      on ? "border-[#6FE3D4] bg-[#6FE3D4] text-[#0C1311]" : "border-white/15 text-white/80 hover:bg-white/10"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {s.label}
                  </button>
                )
              })}
            </div>
            <div id="trip-panel" role="tabpanel" aria-labelledby={`trip-tab-${stage.id}`} className="pg-stage mt-9 min-h-[15rem]" key={stage.id}>
              <h3 className="font-display text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.03em]">{stage.title}</h3>
              <p className="mt-4 max-w-[30rem] text-[17px] leading-[1.6] text-white/70">{stage.body}</p>
              <p className="mt-5 text-[14px] font-medium text-[#6FE3D4]">{stage.partner}</p>
            </div>
          </div>

          <div className="pg-stage lg:min-h-[26rem]" key={`v-${stage.id}`} aria-live="polite">
            {stage.visual(m, india)}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-8 border-t border-white/10 pt-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[13px] text-white/45">Built on</p>
            <ul className="mt-3 flex flex-wrap gap-x-7 gap-y-2 font-display text-[19px] font-semibold tracking-[-0.01em] text-white/80">
              {BUILT_ON.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/early-access/" className="inline-flex items-center justify-center rounded-full bg-[#6FE3D4] px-7 py-3.5 font-display text-[16px] font-semibold text-[#0C1311] transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
              Join the trips waitlist
            </Link>
            <Link href="/features/" className="inline-block py-2 text-[15px] font-medium text-[#6FE3D4] underline underline-offset-4">
              See everything trips will do
            </Link>
          </div>
        </div>
        <p className="mt-8 text-[12px] text-white/40">Examples show how the beta works. Names, times and prices are illustrative.</p>
      </div>
    </section>
  )
}
