"use client"

import { useEffect, useRef, useState } from "react"

import { TourArt } from "@/components/home/tour-art"


type Stop = { id: string; title: string; body: string; file: string; alt: string }

// The real app, one screen at a time. Tap a line and the phone changes.
const STOPS: Stop[] = [
  {
    id: "rooms",
    title: "Find a place to live, and people to live with.",
    body: "See rooms near where you're headed, with the rent, the area and what's included.",
    file: "rooms",
    alt: "The Rooms screen: rooms for rent with price and area.",
  },
  {
    id: "match",
    title: "See who fits before you message anyone.",
    body: "Say how you live, early or late, tidy or relaxed, and see the people whose days match yours.",
    file: "roomie",
    alt: "The flatmate match screen, where you pick how you like to live.",
  },
  {
    id: "cabs",
    title: "Going the same way? Share the ride.",
    body: "Join a cab someone else is taking, or post yours. The fare is split for you, and you chat once the host says yes.",
    file: "cab",
    alt: "The cab sharing screen: rides other people are taking.",
  },
  {
    id: "order",
    title: "Order together. Split it in one tap.",
    body: "Start a group order, let everyone add theirs, and see exactly who owes what when it arrives.",
    file: "order",
    alt: "The group order screen, where people add what they want.",
  },
  {
    id: "area",
    title: "Make the new place feel known.",
    body: "What's close to you, and a checklist for your first week: a GP, an emergency contact, your deposit.",
    file: "area",
    alt: "The area guide screen with places near you and a settling-in checklist.",
  },
]

const STEP_MS = 7000

export function AppTour({ caption, copy, screens = "newcomer" }: { caption: string; screens?: string; copy?: Partial<Record<string, string>> }) {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const [paused, setPaused] = useState(false)
  const reduced = useRef(false)
  const phoneRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const fromHash = () => {
      const id = window.location.hash.replace("#", "")
      const i = STOPS.findIndex((s) => s.id === id)
      if (i >= 0) {
        setActive(i)
        setAuto(false)
      }
    }
    fromHash()
    window.addEventListener("hashchange", fromHash)
    return () => window.removeEventListener("hashchange", fromHash)
  }, [])

  useEffect(() => {
    if (!auto || paused || reduced.current) return
    const t = window.setTimeout(() => setActive((a) => (a + 1) % STOPS.length), STEP_MS)
    return () => window.clearTimeout(t)
  }, [active, auto, paused])

  const choose = (i: number) => {
    setActive(i)
    setAuto(false)
    // On a phone the screen sits above the list, so bring it back into view.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      phoneRef.current?.scrollIntoView({ behavior: reduced.current ? "auto" : "smooth", block: "center" })
    }
  }
  const running = auto && !paused && !reduced.current

  return (
    <section id="tour" className="bg-[#FAFAF8] px-6 py-20 lg:py-32" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-24">
        <div className="order-2 lg:order-1">
          <ol className="divide-y divide-[#0F172A]/12 border-y border-[#0F172A]/12">
            {STOPS.map((s, i) => {
              const on = i === active
              return (
                <li key={s.id} id={s.id} className="relative scroll-mt-24">
                  <h3 className="font-display text-[clamp(1.5rem,2.6vw,2.15rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
                    <button
                      type="button"
                      onClick={() => choose(i)}
                      aria-expanded={on}
                      className={`block w-full py-6 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B766F] ${on ? "text-[#0F172A]" : "text-[#0F172A]/45 hover:text-[#0F172A]/80"}`}
                    >
                      {s.title}
                    </button>
                  </h3>
                  <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="max-w-[30rem] pb-7 text-[18px] leading-[1.6] text-[#475569]">{copy?.[s.id] ?? s.body}</p>
                    </div>
                  </div>
                  {on && (
                    <span
                      key={`${active}-${running}`}
                      aria-hidden="true"
                      className="pg-tour-bar absolute bottom-0 left-0 h-[2px] bg-[#0B766F]"
                      style={running ? { animationDuration: `${STEP_MS}ms` } : { width: "100%" }}
                    />
                  )}
                </li>
              )
            })}
          </ol>
          <p className="mt-6 text-[14px] leading-[1.5] text-[#475569]">{caption}</p>
        </div>

        <div ref={phoneRef} className="relative isolate order-1 flex justify-center overflow-hidden rounded-[2rem] bg-[#EAF5F3] px-6 py-12 lg:sticky lg:top-28 lg:order-2">
          <TourArt id={STOPS[active].id} />
          <div className="relative w-full max-w-[17rem] rounded-[2.6rem] bg-[#0C1311] p-[0.5rem] shadow-[0_50px_80px_-45px_rgba(12,19,17,0.55)]">
            <div className="relative aspect-[780/1668] w-full overflow-hidden rounded-[2.15rem] bg-white">
              {STOPS.map((s, i) => (
                // eslint-disable-next-line @next/next/no-img-element -- static export, images are served as they are
                <img
                  key={s.id}
                  src={`/app-screens/${screens}/${s.file}.webp`}
                  alt={i === active ? s.alt : ""}
                  aria-hidden={i === active ? undefined : true}
                  width={780}
                  height={1668}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[650ms] ease-[cubic-bezier(0.2,0.9,0.25,1.06)] motion-reduce:transition-none ${
                    i === active ? "translate-y-0 scale-100 opacity-100" : i < active ? "-translate-y-[5%] scale-[0.97] opacity-0" : "translate-y-[7%] scale-[0.99] opacity-0"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
