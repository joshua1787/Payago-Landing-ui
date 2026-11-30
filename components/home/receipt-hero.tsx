"use client"

import { useEffect, useRef, useState } from "react"

import { captureEvent } from "@/lib/analytics"
import { APP_STORE_URL, PLAY_URL } from "@/lib/local-money"
import { useLocalMoney } from "@/lib/use-local-money"

const APP_URL = "https://app.payago.in"
const TINT = ["#0B766F", "#FF8A3D", "#1FB57A", "#0A84FF"]

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const ease = (v: number) => {
  const t = clamp(v)
  return t * t * (3 - 2 * t)
}

/**
 * The opening: a real receipt that tears into four strips as you scroll,
 * each strip flying to a friend and becoming their share.
 */
export function ReceiptHero() {
  const money = useLocalMoney()
  const box = useRef<HTMLElement>(null)
  const [p, setP] = useState(0)
  const [wide, setWide] = useState(true)

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let frame = 0
    const read = () => {
      frame = 0
      setWide(window.innerWidth >= 640)
      if (still) {
        setP(1)
        return
      }
      const el = box.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const span = r.height - window.innerHeight
      setP(span <= 0 ? 1 : clamp(-r.top / span))
    }
    const on = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }
    read()
    window.addEventListener("scroll", on, { passive: true })
    window.addEventListener("resize", on)
    return () => {
      window.removeEventListener("scroll", on)
      window.removeEventListener("resize", on)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  const india = money.symbol === "₹"
  const [mode, setMode] = useState<"trip" | "flat">("trip")
  // Amounts are written in the visitor's own currency, so a flat in Chennai and a flat in London both look real.
  const fmt = (v: number) =>
    `${money.symbol}${v.toLocaleString(money.numberLocale, india ? { maximumFractionDigits: 0 } : { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  const scene =
    mode === "trip"
      ? {
          title: "FISHERMAN'S WHARF",
          sub: india ? "Goa trip, table 12, 4 guests" : "Weekend trip, table 12, 4 guests",
          friends: ["Asha", "Ravi", "Meena", "You"],
          items: (india
            ? [["Grilled fish platter", 3200], ["Prawn curry", 1800], ["Veg thali x2", 1600], ["Fresh lime soda x4", 1000], ["Mango kulfi x2", 800]]
            : [["Seafood platter", 32], ["Linguine", 18], ["Salads x2", 16], ["Lemonade x4", 10], ["Desserts x2", 8]]) as [string, number][],
          start: "One bill.",
        }
      : {
          title: "FLAT 3B, NOVEMBER",
          sub: "4 flatmates, everything for the month",
          friends: ["Asha", "Ravi", "Meena", "You"],
          items: (india
            ? [["Rent", 24000], ["Electricity", 1600], ["Wi-Fi", 1000], ["Maid and cook", 3000], ["Groceries and milk", 4200], ["Gas cylinder", 1200]]
            : [["Rent", 1800], [money.region === "GB" ? "Council tax" : "Utilities", 160], ["Energy", 140], [money.region === "GB" ? "Broadband" : "Internet", 40], ["Groceries", 220], ["Cleaner", 40]]) as [string, number][],
          start: "One month of bills.",
        }
  const items = scene.items
  const total = items.reduce((s, [, v]) => s + v, 0)

  // Choreography, all from the scroll.
  const intro = ease(p / 0.12) // headline gives way, receipt rises
  const tear = ease((p - 0.1) / 0.12) // the cut lines draw
  const apart = ease((p - 0.22) / 0.2) // strips separate
  const land = ease((p - 0.42) / 0.2) // strips fly to friends and shrink
  const done = ease((p - 0.6) / 0.12) // shares and the call to action

  const spread = wide ? 150 : 22
  const W = wide ? 300 : Math.min(300, 0.78 * (typeof window === "undefined" ? 390 : window.innerWidth))
  const step = wide ? 136 : 90 // avatar spacing
  const stage = (
    <div className="relative mx-auto h-[min(72svh,560px)] w-full max-w-[44rem]">
      {/* What's being split: a trip dinner or a month of flat bills */}
      <div
        role="radiogroup"
        aria-label="What to split"
        className="absolute left-1/2 z-20 flex -translate-x-1/2 rounded-full bg-white/80 p-1 shadow-[0_10px_30px_-15px_rgba(8,60,56,0.4)] ring-1 ring-black/[0.06] backdrop-blur"
        style={{ top: -58 + (1 - intro) * 220, opacity: 1 - ease((p - 0.4) / 0.1), pointerEvents: p > 0.45 ? "none" : "auto" }}
      >
        {(["trip", "flat"] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={mode === m}
            onClick={() => {
              setMode(m)
              captureEvent("hero_mode_switch", { mode: m })
            }}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-[14px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B766F] ${mode === m ? "bg-black text-white" : "text-[#3A3A3C] hover:text-black"}`}
          >
            {m === "trip" ? "Trip dinner" : "Flat bills"}
          </button>
        ))}
      </div>
      {/* The receipt, as four strips cut from the same paper. */}
      {[0, 1, 2, 3].map((i) => {
        const off = i - 1.5
        // The strip's middle ends over its friend.
        const x = off * (spread * apart * (1 - land) + (step - W / 4) * land)
        const y = (1 - intro) * 220 + apart * 26 + land * 40
        const rot = off * (wide ? 7 : 5) * apart * (1 - land)
        const scale = 1 - land * 0.85
        return (
          <div
            key={i}
            aria-hidden={i > 0}
            className="absolute left-1/2 top-0 w-[min(78vw,300px)] will-change-transform"
            style={{
              transform: `translate3d(calc(-50% + ${x}px), ${y}px, 0) rotate(${rot}deg) scale(${scale})`,
              transformOrigin: `${12.5 + i * 25}% 100%`,
              clipPath: `inset(0 ${(3 - i) * 25}% 0 ${i * 25}%)`,
              opacity: 1 - ease((p - 0.5) / 0.12),
            }}
          >
            <Receipt title={scene.title} sub={scene.sub} items={items} total={total} fmt={fmt} tear={tear} first={i === 0} />
          </div>
        )
      })}

      {/* Biscuit watches the split and calls it */}
      <div className="pointer-events-none absolute right-[-4%] z-10 hidden w-[150px] sm:block" style={{ top: (1 - intro) * 220 + 160 - done * 120 }} aria-hidden="true">
        <p className="mb-2 w-max max-w-[180px] -translate-x-1/3 rounded-[16px] rounded-br-[4px] bg-white px-3.5 py-2 text-[14px] font-medium text-black shadow-[0_14px_30px_-14px_rgba(0,0,0,0.35)]">
          {done > 0.5 ? `Sorted. ${fmt(total / 4)} each.` : apart > 0.3 ? "Cutting it fairly…" : intro > 0.4 ? "Leave this to me." : "Scroll, I'll split it."}
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element -- static art from the app */}
        <img src="/cat/biscuit.png" alt="" width={520} height={480} className="w-full" />
      </div>

      {/* The friends, who each end up with a share. */}
      <ul
        className="absolute inset-x-0 flex justify-center"
        style={{ top: wide ? 330 : 300, gap: wide ? 64 : 18, opacity: ease((p - 0.38) / 0.12), transform: `translateY(${-done * (wide ? 170 : 120)}px)` }}
        aria-label={`The bill splits four ways: ${fmt(total / 4)} each.`}
      >
        {scene.friends.map((name, i) => (
          <li key={name} className="flex w-[72px] flex-col items-center text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full font-display text-[18px] font-semibold text-white shadow-[0_12px_30px_-12px_rgba(0,0,0,0.5)]" style={{ background: TINT[i] }}>
              {name[0]}
            </span>
            <span className="mt-2 text-[14px] font-medium text-black">{name}</span>
            <span
              className="mt-1 rounded-full bg-black px-2.5 py-1 font-display text-[14px] font-semibold tabular-nums text-white"
              style={{ opacity: done, transform: `translateY(${(1 - done) * 10}px)` }}
            >
              {fmt(total / 4)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <section ref={box} data-nav="light" className="relative h-[250vh] bg-[radial-gradient(120%_80%_at_50%_0%,#FFFFFF_0%,#EEF6F4_60%,#E3F1EE_100%)]">
      <div className="sticky top-0 flex h-[100svh] flex-col items-center overflow-hidden px-6 pt-[96px] lg:pt-[110px]">
        <div className="relative z-10 h-[clamp(250px,36svh,330px)] w-full shrink-0 max-w-5xl text-center">
          {/* Opening words and actions */}
          <div className="absolute inset-0" style={{ opacity: 1 - intro, transform: `translateY(${-intro * 40}px)`, visibility: intro > 0.98 ? "hidden" : "visible", pointerEvents: intro > 0.5 ? "none" : "auto" }}>
            <h1 className="pg-rise font-display text-[clamp(2.7rem,7.4vw,6.2rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-black">Split everything. Free.</h1>
            <p className="pg-rise mx-auto mt-4 max-w-[34rem] text-[clamp(1.05rem,1.8vw,1.4rem)] leading-[1.4] text-[#6E6E73] [animation-delay:120ms]">
              Trips, flat rent and dinners with friends, plus your own spending. No limit on how many bills you add.
            </p>
            <div className="pg-rise mt-6 flex flex-wrap items-center justify-center gap-2.5 [animation-delay:220ms] sm:gap-3">
              <a href={APP_URL} onClick={() => captureEvent("hero_start_free_click")} className="rounded-full bg-[#0B766F] px-6 py-3 font-display text-[16px] font-semibold text-white transition-colors hover:bg-[#08524D] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B766F] sm:px-7 sm:py-3.5 sm:text-[17px]">
                Start free
              </a>
              <a href={APP_STORE_URL} onClick={() => captureEvent("hero_app_store_click")} className="rounded-full border border-black/15 bg-white/60 px-5 py-3 font-display text-[16px] font-semibold text-black hover:bg-white sm:px-6 sm:py-3.5 sm:text-[17px]">
                App Store
              </a>
              <a href={PLAY_URL} onClick={() => captureEvent("hero_play_click")} className="rounded-full border border-black/15 bg-white/60 px-5 py-3 font-display text-[16px] font-semibold text-black hover:bg-white sm:px-6 sm:py-3.5 sm:text-[17px]">
                Google Play
              </a>
            </div>
            <p className="mt-4 text-[14px] text-[#6E6E73]">{india ? "Settle up by UPI in one tap. " : "Works in 10 currencies. "}No card needed.<span className="hidden sm:inline"> Scroll to watch a bill split.</span></p>
          </div>
          {/* Middle words */}
          <p
            aria-hidden="true"
            className="absolute inset-x-0 top-[22%] font-display text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[1] tracking-[-0.04em] text-black"
            style={{ opacity: intro * (1 - done) }}
          >
            {apart < 0.5 ? scene.start : "Four fair shares."}
          </p>
          {/* Closing words and the call to action */}
          <div className="absolute inset-x-0 top-[6%]" style={{ opacity: done, transform: `translateY(${(1 - done) * 24}px)`, visibility: done < 0.02 ? "hidden" : "visible", pointerEvents: done > 0.5 ? "auto" : "none" }}>
            <p className="font-display text-[clamp(2.4rem,6.2vw,5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-black">Split in one tap.</p>
            <p className="mx-auto mt-4 max-w-[30rem] text-[clamp(1.05rem,1.7vw,1.3rem)] text-[#6E6E73]">
              {mode === "flat"
                ? "Rent, bills and groceries, split every month. Everyone sees what they owe."
                : india
                  ? "Everyone sees their share and settles by UPI."
                  : "Everyone sees their share, and settling up takes a tap."}
            </p>
            <a
              href={APP_URL}
              tabIndex={done > 0.5 ? 0 : -1}
              onClick={() => captureEvent("hero_receipt_cta_click")}
              className="mt-6 inline-block rounded-full bg-[#0B766F] px-7 py-3.5 font-display text-[17px] font-semibold text-white hover:bg-[#08524D]"
            >
              Start free
            </a>
          </div>
        </div>

        <div className="mt-8 w-full flex-1 sm:mt-0">{stage}</div>

      </div>
    </section>
  )
}

function Receipt({ title, sub, items, total, fmt, tear, first }: { title: string; sub: string; items: [string, number][]; total: number; fmt: (v: number) => string; tear: number; first: boolean }) {
  return (
    <div
      className="relative bg-[#FFFEFA] px-6 pb-9 pt-7 font-mono text-[13px] leading-[1.55] text-[#2C2C2E] shadow-[0_40px_80px_-40px_rgba(8,60,56,0.45)] [clip-path:polygon(0_0,100%_0,100%_97%,96%_100%,92%_97%,88%_100%,84%_97%,80%_100%,76%_97%,72%_100%,68%_97%,64%_100%,60%_97%,56%_100%,52%_97%,48%_100%,44%_97%,40%_100%,36%_97%,32%_100%,28%_97%,24%_100%,20%_97%,16%_100%,12%_97%,8%_100%,4%_97%,0_100%)]"
      role={first ? "img" : undefined}
      aria-label={first ? `A restaurant receipt for ${fmt(total)}, split four ways.` : undefined}
    >
      <p className="text-center font-sans text-[15px] font-bold tracking-[0.02em]">{title}</p>
      <p className="text-center text-[11px] text-[#8E8E93]">{sub}</p>
      <div className="my-3 border-t border-dashed border-[#C7C7CC]" />
      {items.map(([name, v]) => (
        <p key={name} className="flex justify-between gap-3">
          <span className="truncate">{name}</span>
          <span className="tabular-nums">{fmt(v)}</span>
        </p>
      ))}
      <div className="my-3 border-t border-dashed border-[#C7C7CC]" />
      <p className="flex justify-between text-[16px] font-bold">
        <span>TOTAL</span>
        <span className="tabular-nums">{fmt(total)}</span>
      </p>
      <p className="mt-3 text-center text-[11px] text-[#8E8E93]">{title.startsWith("FLAT") ? "Due on the 1st" : "Thank you. Come again!"}</p>
      {/* Cut lines, drawn top to bottom as you scroll */}
      {[1, 2, 3].map((k) => (
        <span
          key={k}
          aria-hidden="true"
          className="absolute top-0 w-0 border-l-2 border-dashed border-[#0B766F]"
          style={{ left: `${k * 25}%`, height: `${tear * 100}%` }}
        />
      ))}
    </div>
  )
}
