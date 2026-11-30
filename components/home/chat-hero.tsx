"use client"

import { useEffect, useState } from "react"
import { ArrowLeft, Mic, SendHorizontal, Split } from "lucide-react"

import { captureEvent } from "@/lib/analytics"
import { APP_STORE_URL, PLAY_URL } from "@/lib/local-money"
import { useLocalMoney } from "@/lib/use-local-money"
import { IPhone } from "@/components/home/iphone"

const APP_URL = "https://app.payago.in"

type Person = { name: string; face: string; tint: string }
type Line = { who: number; typed: string; title: string; category: string; total: number }
type Group = { kind: string; icon: string; name: string; sign: string; locale: string; decimals: number; cast: Person[]; earlier: Line; lines: [Line, Line] }

const YOU: Person = { name: "You", face: "🧑", tint: "#DDF1EE" }

/** Real kinds of groups, around the world. Every total divides exactly by four. */
const GROUPS: Record<string, Group> = {
  "₹": {
    kind: "Trips", icon: "🏖️", name: "Goa trip", sign: "₹", locale: "en-IN", decimals: 2,
    cast: [YOU, { name: "Asha", face: "👩🏽", tint: "#F8E1EA" }, { name: "Ravi", face: "👨🏾", tint: "#E1ECF6" }, { name: "Meena", face: "👩🏽‍🦱", tint: "#EFE3F6" }],
    earlier: { who: 1, typed: "villa for 3 nights 36000", title: "Villa, 3 nights", category: "Stay", total: 36000 },
    lines: [
      { who: 0, typed: "dinner 4800", title: "Dinner", category: "Food", total: 4800 },
      { who: 2, typed: "cab to the beach 640", title: "Cab to the beach", category: "Travel", total: 640 },
    ],
  },
  "€": {
    kind: "Family", icon: "👨‍👩‍👧", name: "Family in Barcelona", sign: "€", locale: "en-IE", decimals: 2,
    cast: [YOU, { name: "Mum", face: "👩🏻‍🦳", tint: "#F8E1EA" }, { name: "Dad", face: "👨🏻‍🦳", tint: "#E1ECF6" }, { name: "Lucía", face: "👧🏻", tint: "#FFF0D9" }],
    earlier: { who: 2, typed: "hotel 480, 2 nights", title: "Hotel, 2 nights", category: "Stay", total: 480 },
    lines: [
      { who: 0, typed: "tapas 110", title: "Tapas", category: "Food", total: 110 },
      { who: 1, typed: "taxi 34", title: "Taxi", category: "Travel", total: 34 },
    ],
  },
  "$": {
    kind: "Dinners", icon: "🍽️", name: "Friday dinners", sign: "$", locale: "en-US", decimals: 2,
    cast: [YOU, { name: "Maya", face: "👩🏾", tint: "#F8E1EA" }, { name: "Jordan", face: "👨🏿", tint: "#E1ECF6" }, { name: "Sam", face: "🧑🏼", tint: "#FFF0D9" }],
    earlier: { who: 1, typed: "brunch on saturday 96", title: "Saturday brunch", category: "Food", total: 96 },
    lines: [
      { who: 0, typed: "dinner 120", title: "Dinner", category: "Food", total: 120 },
      { who: 2, typed: "uber home 46", title: "Uber home", category: "Travel", total: 46 },
    ],
  },
  "¥": {
    kind: "Work", icon: "💼", name: "Team lunch", sign: "¥", locale: "ja-JP", decimals: 0,
    cast: [YOU, { name: "Yuki", face: "👩🏻", tint: "#F8E1EA" }, { name: "Ken", face: "👨🏻", tint: "#E1ECF6" }, { name: "Aiko", face: "👩🏻‍🦰", tint: "#EFE3F6" }],
    earlier: { who: 1, typed: "bento order 8400", title: "Bento order", category: "Food", total: 8400 },
    lines: [
      { who: 0, typed: "ramen 7200", title: "Ramen", category: "Food", total: 7200 },
      { who: 2, typed: "coffee 3200", title: "Coffee", category: "Food", total: 3200 },
    ],
  },
  "£": {
    kind: "Flatmates", icon: "🏠", name: "Flat 3B", sign: "£", locale: "en-GB", decimals: 2,
    cast: [YOU, { name: "Sara", face: "👩🏽", tint: "#F8E1EA" }, { name: "Tom", face: "👨🏼", tint: "#E1ECF6" }, { name: "Leo", face: "👨🏽‍🦱", tint: "#FFF0D9" }],
    earlier: { who: 1, typed: "november rent 2400", title: "November rent", category: "Rent", total: 2400 },
    lines: [
      { who: 0, typed: "groceries 96", title: "Groceries", category: "Groceries", total: 96 },
      { who: 2, typed: "wifi 32", title: "Wi-Fi", category: "Bills", total: 32 },
    ],
  },
}

/** What people use PayaGo for. "Just you" is the personal side, not a group. */
const USES = [
  { kind: "Trips", icon: "🏖️" },
  { kind: "Flatmates", icon: "🏠" },
  { kind: "Dinners", icon: "🍽️" },
  { kind: "Family", icon: "👨‍👩‍👧" },
  { kind: "Work", icon: "💼" },
  { kind: "Just you", icon: "💳" },
]

const fmt = (g: Group, v: number) => `${g.sign}${v.toLocaleString(g.locale, { minimumFractionDigits: g.decimals, maximumFractionDigits: g.decimals })}`

/**
 * The opening, Apple style: the product itself, lit on a dark stage. A live PayaGo group
 * where typed messages become split cards, moving through the kinds of groups people keep.
 */
export function ChatHero() {
  const money = useLocalMoney()
  const india = money.symbol === "₹"
  const [order, setOrder] = useState<Group[]>([GROUPS["£"]])
  const [g, setG] = useState(0)
  const [step, setStep] = useState(0) // 0 waiting · 1 typing · 2 sent · 3 card · 4 friend typing · 5 friend sent · 6 friend card
  const [chars, setChars] = useState(0)

  useEffect(() => {
    const first = GROUPS[money.symbol] ?? GROUPS["$"]
    setOrder([first, ...Object.values(GROUPS).filter((x) => x !== first)])
    setG(0)
  }, [money.symbol])

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(6)
      setChars(99)
      return
    }
    const group = order[g]
    if (!group) return
    const typed = group.lines[0].typed
    const timers: number[] = []
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms))
    setStep(0)
    setChars(0)
    at(500, () => setStep(1))
    for (let i = 1; i <= typed.length; i++) at(500 + i * 75, () => setChars(i))
    const sent = 700 + typed.length * 75
    at(sent, () => setStep(2))
    at(sent + 650, () => setStep(3))
    at(sent + 1900, () => setStep(4))
    at(sent + 2900, () => setStep(5))
    at(sent + 3550, () => setStep(6))
    at(sent + 7200, () => setG((x) => (x + 1) % order.length))
    return () => timers.forEach(clearTimeout)
  }, [g, order])

  const group = order[g] ?? GROUPS["£"]
  const [mine, theirs] = group.lines
  const names = group.cast.map((p) => p.name).join(", ")
  // Each person's share of everything on screen so far.
  const running = (group.earlier.total + (step >= 3 ? mine.total : 0) + (step >= 6 ? theirs.total : 0)) / 4

  return (
    <section data-nav="dark" className="relative overflow-hidden bg-black px-6 pb-20 pt-[112px] text-center text-white lg:pb-28 lg:pt-[132px]">
      <h1 className="pg-rise font-display text-[clamp(2.8rem,7.6vw,6.4rem)] font-semibold leading-[0.95] tracking-[-0.045em]">Split everything. Free.</h1>
      <p className="pg-rise mx-auto mt-5 max-w-[34rem] text-[clamp(1.05rem,1.8vw,1.4rem)] leading-[1.4] text-[#A1A1A6] [animation-delay:120ms]">
        Trips, flat rent and dinners with friends, plus your own spending. Anywhere in the world, with no limit on bills.
      </p>
      <div className="pg-rise mt-7 flex flex-wrap items-center justify-center gap-2.5 [animation-delay:220ms] sm:gap-3">
        <a href={APP_URL} onClick={() => captureEvent("hero_start_free_click")} className="rounded-full bg-[#0B766F] px-6 py-3 font-display text-[16px] font-semibold text-white transition-colors hover:bg-[#0E8F86] focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-7 sm:py-3.5 sm:text-[17px]">
          Start free
        </a>
        <a href={APP_STORE_URL} onClick={() => captureEvent("hero_app_store_click")} className="rounded-full border border-white/25 px-5 py-3 font-display text-[16px] font-semibold text-white hover:bg-white/10 sm:px-6 sm:py-3.5 sm:text-[17px]">
          App Store
        </a>
        <a href={PLAY_URL} onClick={() => captureEvent("hero_play_click")} className="rounded-full border border-white/25 px-5 py-3 font-display text-[16px] font-semibold text-white hover:bg-white/10 sm:px-6 sm:py-3.5 sm:text-[17px]">
          Google Play
        </a>
      </div>
      <p className="mt-4 text-[14px] text-[#86868B]">{india ? "Settle up by UPI in one tap. " : ""}Works in 10 currencies. No card needed.</p>

      {/* What it's for: one row on phones */}
      <ul aria-label="What people use PayaGo for" className="mx-auto mt-10 flex max-w-md flex-wrap justify-center gap-2 lg:hidden">
        {USES.map((u) => (
          <li key={u.kind} className={`rounded-full px-3 py-1.5 text-[14px] transition-colors duration-500 ${u.kind === group.kind ? "bg-white text-black" : "bg-white/[0.08] text-[#A1A1A6]"}`}>
            <span aria-hidden="true">{u.icon}</span> {u.kind}
          </li>
        ))}
      </ul>

      {/* The stage */}
      <div className="relative mx-auto mt-10 max-w-5xl lg:mt-20">
        {/* Light from below, like a product shot */}
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[18%] h-[70%] w-[70%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(25,228,204,0.22),rgba(11,118,111,0.08)_55%,transparent)] blur-2xl" />

        {/* Left: what it's for, lighting up with the group on screen */}
        <div className="absolute left-0 top-[20%] hidden w-60 text-right lg:block">
          <p className="font-display text-[21px] font-semibold text-white">One app for every group.</p>
          <ul aria-label="What people use PayaGo for" className="mt-5 flex flex-col items-end gap-2.5">
            {USES.map((u) => {
              const on = u.kind === group.kind
              return (
                <li key={u.kind} className={`flex items-center gap-3 rounded-full py-1.5 pl-4 pr-1.5 text-[16px] transition-all duration-500 ${on ? "bg-white text-black shadow-[0_10px_40px_-10px_rgba(25,228,204,0.6)]" : "text-[#86868B]"}`}>
                  {u.kind}
                  <span aria-hidden="true" className={`flex h-9 w-9 items-center justify-center rounded-full text-[20px] ${on ? "bg-[#E8F5F3]" : "bg-white/[0.07]"}`}>{u.icon}</span>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Right: who owes what, as it happens */}
        <div className="absolute right-0 top-[20%] hidden w-60 text-left lg:block">
          <p className="font-display text-[21px] font-semibold text-white">Everyone&apos;s share, live.</p>
          <ul aria-hidden="true" className="mt-5 flex flex-col gap-3">
            {group.cast.map((p, i) => (
              <li key={`${group.name}-${p.name}`} className="pg-soft flex items-center gap-3" style={{ animationDelay: `${i * 80}ms` }}>
                <span className="flex h-11 w-11 items-center justify-center rounded-full text-[24px]" style={{ background: p.tint }}>{p.face}</span>
                <span className="w-16 text-[16px] text-[#D2D2D7]">{p.name}</span>
                <span key={running} className="pg-soft rounded-full bg-white/[0.08] px-3 py-1 font-display text-[15px] font-semibold tabular-nums text-white">{fmt(group, running)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[14px] text-[#86868B]">Exact to the cent, in any currency.</p>
        </div>

        <IPhone lit className="relative mx-auto w-[min(80vw,330px)]">
          <div
            role="img"
            aria-label={`A PayaGo group called ${group.name}. ${group.cast[mine.who].name} typed "${mine.typed}" and it became a card: ${fmt(group, mine.total / 4)} each for ${names}.`}
            className="relative flex aspect-[780/1600] flex-col bg-[#F7F9F9] text-left text-[#0F1F1E] [container-type:inline-size]"
          >
            {/* Header */}
            <div className="flex items-center gap-[3cqw] bg-[#F7F9F9] px-[5cqw] pb-[2cqw] pt-[3cqw]">
              <ArrowLeft className="h-[6cqw] w-[6cqw]" aria-hidden="true" />
              <span key={`i-${group.name}`} aria-hidden="true" className="pg-soft flex h-[10cqw] w-[10cqw] items-center justify-center rounded-[3cqw] bg-[#E3F2F0] text-[5.6cqw]">{group.icon}</span>
              <div key={group.name} className="pg-soft min-w-0">
                <p className="truncate text-[5.4cqw] font-semibold leading-tight">{group.name}</p>
                <p className="text-[3.3cqw] text-[#5F7472]">{group.kind} · {group.cast.map((p) => p.face).join("")}</p>
              </div>
            </div>
            <div className="flex justify-around border-b border-black/[0.06] text-[3.9cqw]">
              <span className="relative pb-[2.4cqw] font-medium text-[#0B766F]">Chat<span className="absolute inset-x-0 bottom-0 h-[0.8cqw] rounded-full bg-[#0B766F]" /></span>
              <span className="text-[#33413F]">Settle up</span>
              <span className="text-[#33413F]">Spending</span>
            </div>

            {/* Conversation */}
            <div className="flex flex-1 flex-col justify-end gap-[3cqw] overflow-hidden px-[4cqw] pb-[3cqw]">
              <div key={group.name} className="pg-soft flex flex-col gap-[3cqw]">
                <p className="mx-auto rounded-full bg-black/[0.05] px-[3cqw] py-[1cqw] text-[3.2cqw] text-[#5F7472]">Today</p>
                <Bubble person={group.cast[group.earlier.who]} text={group.earlier.typed} />
                <Card g={group} line={group.earlier} names={names} />
              </div>
              {step >= 2 && <Bubble person={group.cast[mine.who]} text={mine.typed} />}
              {step >= 3 && <Card g={group} line={mine} names={names} />}
              {step === 4 && (
                <div className="pg-rise flex items-end gap-[2cqw]">
                  <Face person={group.cast[theirs.who]} />
                  <div className="rounded-[4cqw] bg-[#E3F2F0] px-[4cqw] py-[3cqw]">
                    <p className="flex gap-[1.2cqw]" aria-hidden="true">
                      {[0, 1, 2].map((d) => <span key={d} className="pg-dot h-[1.8cqw] w-[1.8cqw] rounded-full bg-[#5F7472]" style={{ animationDelay: `${d * 160}ms` }} />)}
                    </p>
                  </div>
                </div>
              )}
              {step >= 5 && <Bubble person={group.cast[theirs.who]} text={theirs.typed} />}
              {step >= 6 && <Card g={group} line={theirs} names={names} />}
            </div>

            {/* Composer */}
            <div className="flex items-center gap-[2.5cqw] border-t border-black/[0.06] bg-white px-[4cqw] py-[3cqw]">
              <div className="flex flex-1 items-center rounded-full bg-[#F0F3F3] px-[4cqw] py-[2.6cqw] text-[3.9cqw]">
                {step === 1 ? (
                  <span className="text-[#0F1F1E]">
                    {mine.typed.slice(0, chars)}
                    <span className="pg-caret ml-[0.3cqw] inline-block h-[4.4cqw] w-[0.5cqw] translate-y-[0.6cqw] bg-[#0B766F]" />
                  </span>
                ) : (
                  <span className="text-[#8A9B99]">Type an expense…</span>
                )}
              </div>
              <Mic className="h-[5.6cqw] w-[5.6cqw] text-[#5F7472]" aria-hidden="true" />
              <span className={`flex h-[9cqw] w-[9cqw] items-center justify-center rounded-full transition-colors ${step === 1 ? "bg-[#0B766F] text-white" : "bg-[#E3F2F0] text-[#0B766F]"}`}>
                <SendHorizontal className="h-[4.6cqw] w-[4.6cqw]" aria-hidden="true" />
              </span>
            </div>
          </div>
        </IPhone>
      </div>
    </section>
  )
}

function Face({ person, size = 7.5 }: { person: Person; size?: number }) {
  return (
    <span className="flex flex-none items-center justify-center rounded-full" style={{ background: person.tint, width: `${size}cqw`, height: `${size}cqw`, fontSize: `${size * 0.6}cqw` }}>
      {person.face}
    </span>
  )
}

function Bubble({ person, text }: { person: Person; text: string }) {
  return (
    <div className="pg-rise flex max-w-[86%] items-end gap-[2cqw]">
      <Face person={person} />
      <div className="rounded-[4cqw] rounded-bl-[1.5cqw] bg-[#E3F2F0] px-[4cqw] py-[2.4cqw]">
        <p className="text-[3.3cqw] font-semibold text-[#0B766F]">{person.name}</p>
        <p className="text-[4.1cqw] leading-snug">{text}</p>
      </div>
    </div>
  )
}

function Card({ g, line, names }: { g: Group; line: Line; names: string }) {
  const who = g.cast[line.who]
  return (
    <div className="pg-rise relative overflow-hidden rounded-[4.5cqw] bg-white py-[3.4cqw] pl-[5cqw] pr-[4cqw] shadow-[0_6px_20px_-12px_rgba(0,0,0,0.25)]">
      <span className="absolute inset-y-0 left-0 w-[1.2cqw] bg-[#1F7A3A]" />
      <div className="flex items-start gap-[3cqw]">
        <Face person={who} size={8.5} />
        <div className="min-w-0 flex-1">
          <p className="flex justify-between gap-[2cqw] text-[4.3cqw] font-semibold">
            <span className="truncate">{line.title}</span>
            <span className="tabular-nums">{fmt(g, line.total)}</span>
          </p>
          <p className="text-[3.3cqw] text-[#5F7472]">{who.name} paid · {line.category}</p>
        </div>
      </div>
      <p className="mt-[2.4cqw] flex w-fit max-w-full items-center gap-[1.6cqw] rounded-full border border-[#BFDCD8] bg-[#EEF7F6] px-[3cqw] py-[1.4cqw] text-[3.3cqw] text-[#0F1F1E]">
        <Split className="h-[3.6cqw] w-[3.6cqw] flex-none text-[#0B766F]" aria-hidden="true" />
        <span className="truncate"><span className="tabular-nums">{fmt(g, line.total / 4)} each</span> · {names}</span>
      </p>
    </div>
  )
}
