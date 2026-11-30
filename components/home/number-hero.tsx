"use client"

import { useEffect, useRef, useState } from "react"

import { captureEvent } from "@/lib/analytics"
import { APP_STORE_URL, PLAY_URL } from "@/lib/local-money"
import { useLocalMoney } from "@/lib/use-local-money"

const APP_URL = "https://app.payago.in"

/** One dinner for four, as it would be priced around the world. Every total divides exactly by four. */
const MONEY = [
  { code: "USD", sign: "$", total: 12000, decimals: 2, locale: "en-US" },
  { code: "EUR", sign: "€", total: 11000, decimals: 2, locale: "en-IE" },
  { code: "GBP", sign: "£", total: 9600, decimals: 2, locale: "en-GB" },
  { code: "INR", sign: "₹", total: 4800, decimals: 0, locale: "en-IN" },
  { code: "JPY", sign: "¥", total: 18000, decimals: 0, locale: "ja-JP" },
] as const
type Money = (typeof MONEY)[number]

const PEOPLE = ["You", "Asha", "Ravi", "Meena"]

function format(m: Money, minor: number) {
  const v = m.decimals ? minor / 100 : minor
  return `${m.sign}${v.toLocaleString(m.locale, { minimumFractionDigits: m.decimals, maximumFractionDigits: m.decimals })}`
}

/**
 * The opening: one number, the bill, cut cleanly into four shares.
 * Then the same bill, in the world's other currencies.
 */
export function NumberHero() {
  const local = useLocalMoney()
  const india = local.symbol === "₹"
  const [phase, setPhase] = useState<0 | 1 | 2>(0) // whole, cutting, shared
  const [at, setAt] = useState(0)
  const order = useRef<Money[]>([...MONEY])
  const timers = useRef<number[]>([])

  const play = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms))
    setPhase(0)
    later(() => setPhase(1), 1100)
    later(() => setPhase(2), 1900)
  }

  useEffect(() => {
    const mineFirst = MONEY.find((m) => m.sign === local.symbol)
    order.current = mineFirst ? [mineFirst, ...MONEY.filter((m) => m !== mineFirst)] : [...MONEY]
    setAt(0)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase(2)
      return
    }
    play()
    // After the cut, the same bill in other currencies, until the visitor picks one.
    const start = window.setTimeout(() => {
      const tour = window.setInterval(() => setAt((i) => (i + 1) % MONEY.length), 3000)
      timers.current.push(tour)
    }, 4200)
    timers.current.push(start)
    return () => {
      timers.current.forEach((t) => {
        clearTimeout(t)
        clearInterval(t)
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [local.symbol])

  const m = order.current[at] ?? MONEY[0]
  const share = m.total / 4
  const split = phase === 2

  return (
    <section data-nav="light" className="bg-[#FBFBFD] px-6 pb-14 pt-[112px] text-center lg:pb-28 lg:pt-[128px]">
      <h1 className="pg-rise font-display text-[clamp(2.7rem,7.4vw,6.2rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-black">Split everything. Free.</h1>
      <p className="pg-rise mx-auto mt-5 max-w-[34rem] text-[clamp(1.05rem,1.8vw,1.4rem)] leading-[1.4] text-[#6E6E73] [animation-delay:120ms]">
        Trips, flat rent and dinners with friends, plus your own spending. Anywhere in the world, with no limit on bills.
      </p>
      <div className="pg-rise mt-7 flex flex-wrap items-center justify-center gap-2.5 [animation-delay:220ms] sm:gap-3">
        <a href={APP_URL} onClick={() => captureEvent("hero_start_free_click")} className="rounded-full bg-[#0B766F] px-6 py-3 font-display text-[16px] font-semibold text-white transition-colors hover:bg-[#08524D] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B766F] sm:px-7 sm:py-3.5 sm:text-[17px]">
          Start free
        </a>
        <a href={APP_STORE_URL} onClick={() => captureEvent("hero_app_store_click")} className="rounded-full border border-black/15 px-5 py-3 font-display text-[16px] font-semibold text-black hover:bg-black/[0.04] sm:px-6 sm:py-3.5 sm:text-[17px]">
          App Store
        </a>
        <a href={PLAY_URL} onClick={() => captureEvent("hero_play_click")} className="rounded-full border border-black/15 px-5 py-3 font-display text-[16px] font-semibold text-black hover:bg-black/[0.04] sm:px-6 sm:py-3.5 sm:text-[17px]">
          Google Play
        </a>
      </div>
      <p className="mt-4 text-[14px] text-[#86868B]">{india ? "Settle up by UPI in one tap. " : ""}Works in 10 currencies. No card needed.</p>

      {/* The bill, and the cut */}
      <div
        role="img"
        aria-label={`A bill of ${format(m, m.total)}, split four ways: ${format(m, share)} each.`}
        className="relative mx-auto mt-8 h-[clamp(10rem,20vw,14rem)] sm:mt-12 max-w-5xl lg:mt-14"
      >
        <p className="absolute inset-x-0 top-0 text-[13px] text-[#86868B] transition-opacity duration-500" style={{ opacity: split ? 0 : 1 }}>
          Dinner for four
        </p>

        {/* Whole */}
        <p
          aria-hidden="true"
          className="absolute inset-x-0 top-[1.2rem] font-display text-[clamp(4.2rem,13vw,10.5rem)] font-semibold leading-none tracking-[-0.055em] text-black tabular-nums transition-[opacity,filter,transform] duration-700 ease-out"
          style={{ opacity: split ? 0 : 1, filter: split ? "blur(10px)" : "none", transform: split ? "scale(0.92)" : "none" }}
        >
          <span key={`w-${m.code}`} className="pg-soft inline-block">{format(m, m.total)}</span>
        </p>

        {/* The cut lines */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-[12%] top-0 bottom-0 sm:inset-x-[18%]">
          {[1, 2, 3].map((k) => (
            <span
              key={k}
              className="absolute top-0 h-full w-px origin-top bg-[#0B766F] transition-[transform,opacity] duration-700 ease-out"
              style={{ left: `${k * 25}%`, transform: `scaleY(${phase >= 1 ? 1 : 0})`, opacity: phase === 1 ? 1 : 0, transitionDelay: `${(k - 1) * 90}ms` }}
            />
          ))}
        </div>

        {/* Shared */}
        <ul aria-hidden="true" className="absolute inset-x-0 top-[2.4rem] grid grid-cols-4 sm:top-[3.4rem]">
          {PEOPLE.map((name, i) => (
            <li
              key={name}
              className="transition-[opacity,transform] duration-700 ease-out"
              style={{ opacity: split ? 1 : 0, transform: split ? "none" : `translateX(${(1.5 - i) * 40}%)`, transitionDelay: split ? `${i * 70}ms` : "0ms" }}
            >
              <p key={`s-${m.code}`} className="pg-soft font-display text-[clamp(1.35rem,4.6vw,3.6rem)] font-semibold leading-none tracking-[-0.04em] text-black tabular-nums">{format(m, share)}</p>
              <p className="mt-3 text-[14px] text-[#86868B] sm:text-[15px]">{name}</p>
            </li>
          ))}
        </ul>

        <p className="absolute inset-x-0 bottom-0 text-[15px] text-[#6E6E73] transition-opacity duration-700" style={{ opacity: split ? 1 : 0, transitionDelay: split ? "500ms" : "0ms" }}>
          Four fair shares, exact to the cent. In any currency.{" "}
          <button
            type="button"
            tabIndex={split ? 0 : -1}
            onClick={() => {
              play()
              captureEvent("hero_replay")
            }}
            className="font-medium text-[#0B766F] underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B766F]"
          >
            Split it again
          </button>
        </p>
      </div>
    </section>
  )
}
