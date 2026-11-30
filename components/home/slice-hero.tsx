"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import { captureEvent } from "@/lib/analytics"
import { APP_STORE_URL, PLAY_URL } from "@/lib/local-money"
import { useLocalMoney } from "@/lib/use-local-money"

const APP_URL = "https://app.payago.in"

/** One dinner, priced the way it would be around the world. */
const CURRENCIES = [
  { code: "USD", sign: "$", total: 12000, decimals: 2, locale: "en-US" },
  { code: "EUR", sign: "€", total: 11000, decimals: 2, locale: "en-IE" },
  { code: "GBP", sign: "£", total: 9600, decimals: 2, locale: "en-GB" },
  { code: "INR", sign: "₹", total: 4800, decimals: 0, locale: "en-IN" },
  { code: "JPY", sign: "¥", total: 18000, decimals: 0, locale: "ja-JP" },
  { code: "AED", sign: "AED ", total: 44000, decimals: 2, locale: "en-AE" },
  { code: "SGD", sign: "S$", total: 16000, decimals: 2, locale: "en-SG" },
] as const
type Currency = (typeof CURRENCIES)[number]

const PEOPLE = ["You", "Asha", "Ravi", "Meena", "Leo", "Mei"]
const TINT = ["#0B766F", "#FF8A3D", "#1FB57A", "#0A84FF", "#BF5AF2", "#FF375F"]
const MAX = PEOPLE.length

/** Exact shares in minor units: the first few take the leftover cent, so they always add up. */
function shares(total: number, n: number) {
  const base = Math.floor(total / n)
  const extra = total - base * n
  return Array.from({ length: n }, (_, i) => base + (i < extra ? 1 : 0))
}

function format(c: Currency, minor: number) {
  const v = c.decimals ? minor / 100 : minor
  return `${c.sign}${v.toLocaleString(c.locale, { minimumFractionDigits: c.decimals, maximumFractionDigits: c.decimals })}`
}

function localCode(symbol: string) {
  return { "₹": "INR", "£": "GBP", "€": "EUR", "S$": "SGD", "AED ": "AED" }[symbol] ?? "USD"
}

// Coin geometry, in SVG units.
const S = 400
const C = S / 2
const R = 150

function wedge(i: number, n: number) {
  if (n === 1) return `M ${C} ${C - R} A ${R} ${R} 0 1 1 ${C - 0.01} ${C - R} Z`
  const a0 = -Math.PI / 2 + (i * 2 * Math.PI) / n
  const a1 = a0 + (2 * Math.PI) / n
  const p = (a: number) => `${C + R * Math.cos(a)} ${C + R * Math.sin(a)}`
  return `M ${C} ${C} L ${p(a0)} A ${R} ${R} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1)} Z`
}
const mid = (i: number, n: number) => -Math.PI / 2 + ((i + 0.5) * 2 * Math.PI) / n

/**
 * The opening: one coin, the whole bill. Swipe across it and it splits into one more
 * exact share each time, in whichever currency you pick.
 */
export function SliceHero() {
  const money = useLocalMoney()
  const india = money.symbol === "₹"
  const [code, setCode] = useState<string>("USD")
  const [n, setN] = useState(1)
  const [flip, setFlip] = useState(0)
  const [blade, setBlade] = useState<{ x1: number; y1: number; x2: number; y2: number; k: number } | null>(null)
  const [touched, setTouched] = useState(false)
  const svg = useRef<SVGSVGElement>(null)
  const stroke = useRef<{ x: number; y: number }[]>([])
  const [trail, setTrail] = useState("")
  const timers = useRef<number[]>([])

  const cur = CURRENCIES.find((c) => c.code === code) ?? CURRENCIES[0]
  const parts = shares(cur.total, n)

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms))
  }
  const stopDemo = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  const cut = useCallback((angle = -0.35) => {
    // The blade runs through the centre at the swipe's angle.
    const dx = Math.cos(angle) * (R + 40)
    const dy = Math.sin(angle) * (R + 40)
    setBlade({ x1: C - dx, y1: C - dy, x2: C + dx, y2: C + dy, k: Date.now() })
    setN((v) => (v >= MAX ? 1 : v + 1))
  }, [])

  const pickCurrency = (next: string) => {
    setCode(next)
    setFlip((f) => f + 1)
  }

  // Opening: the coin spins through the world's money, lands on yours, then cuts itself three times.
  useEffect(() => {
    const mine = localCode(money.symbol)
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCode(mine)
      setN(4)
      return
    }
    const tour = ["EUR", "JPY", "INR", "GBP"].filter((c) => c !== mine)
    tour.slice(0, 3).forEach((c, i) => later(() => pickCurrency(c), 500 + i * 420))
    later(() => pickCurrency(mine), 500 + 3 * 420)
    later(() => cut(-0.4), 2500)
    later(() => cut(0.5), 3200)
    later(() => cut(-1.2), 3900)
    const world = [mine, ...CURRENCIES.map((c) => c.code).filter((c) => c !== mine)]
    world.slice(1).concat(mine).forEach((c, i) => later(() => pickCurrency(c), 6400 + i * 2600))
    return stopDemo
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [money.symbol])

  // A swipe across the coin is a cut.
  const toLocal = (e: React.PointerEvent) => {
    const box = svg.current!.getBoundingClientRect()
    return { x: ((e.clientX - box.left) / box.width) * S, y: ((e.clientY - box.top) / box.height) * S }
  }
  const onDown = (e: React.PointerEvent) => {
    stroke.current = [toLocal(e)]
    setTrail("")
  }
  const onMove = (e: React.PointerEvent) => {
    if (!stroke.current.length) return
    stroke.current.push(toLocal(e))
    if (stroke.current.length > 24) stroke.current.shift()
    setTrail(stroke.current.map((p) => `${p.x},${p.y}`).join(" "))
  }
  const onUp = () => {
    const pts = stroke.current
    stroke.current = []
    setTrail("")
    if (pts.length < 2) return
    const a = pts[0]
    const b = pts[pts.length - 1]
    const len = Math.hypot(b.x - a.x, b.y - a.y)
    // Distance from the coin's centre to the swipe line.
    const dist = len ? Math.abs((b.x - a.x) * (a.y - C) - (a.x - C) * (b.y - a.y)) / len : Infinity
    if (len > R * 0.8 && dist < R * 0.9) {
      stopDemo()
      setTouched(true)
      cut(Math.atan2(b.y - a.y, b.x - a.x))
      captureEvent("hero_slice", { people: Math.min(n + 1, MAX) })
    }
  }

  const each = n > 1 ? (parts[0] === parts[n - 1] ? `${format(cur, parts[0])} each` : `${format(cur, parts[n - 1])} or ${format(cur, parts[0])} each`) : null
  const say = n === 1 ? "Swipe it. I'll do the maths." : n === MAX ? "Six ways. Not a cent lost." : `${each}. Exact.`

  return (
    <section data-nav="light" className="relative overflow-hidden bg-[radial-gradient(120%_80%_at_50%_0%,#FFFFFF_0%,#EEF6F4_60%,#E3F1EE_100%)] px-6 pb-16 pt-[92px] lg:flex lg:min-h-[100svh] lg:items-center lg:pb-12 lg:pt-[88px]">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-4 lg:grid-cols-[1fr_1fr] lg:gap-10">
      <div className="text-center lg:text-left">
        <h1 className="pg-rise font-display text-[clamp(2.7rem,6.6vw,5.6rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-black">Split everything. Free.</h1>
        <p className="pg-rise mx-auto mt-5 max-w-[34rem] lg:mx-0 text-[clamp(1.05rem,1.8vw,1.4rem)] leading-[1.4] text-[#6E6E73] [animation-delay:120ms]">
          Trips, flat rent and dinners with friends, plus your own spending. Anywhere in the world, with no limit on bills.
        </p>
        <div className="pg-rise mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 [animation-delay:220ms] sm:gap-3">
          <a href={APP_URL} onClick={() => captureEvent("hero_start_free_click")} className="rounded-full bg-[#0B766F] px-6 py-3 font-display text-[16px] font-semibold text-white transition-colors hover:bg-[#08524D] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B766F] sm:px-7 sm:py-3.5 sm:text-[17px]">
            Start free
          </a>
          <a href={APP_STORE_URL} onClick={() => captureEvent("hero_app_store_click")} className="hidden sm:inline-block rounded-full border border-black/15 bg-white/60 px-5 py-3 font-display text-[16px] font-semibold text-black hover:bg-white sm:px-6 sm:py-3.5 sm:text-[17px]">
            App Store
          </a>
          <a href={PLAY_URL} onClick={() => captureEvent("hero_play_click")} className="hidden sm:inline-block rounded-full border border-black/15 bg-white/60 px-5 py-3 font-display text-[16px] font-semibold text-black hover:bg-white sm:px-6 sm:py-3.5 sm:text-[17px]">
            Google Play
          </a>
        </div>
        <p className="mt-4 text-[14px] text-[#6E6E73]">{india ? "Settle up by UPI in one tap. " : ""}Works in 10 currencies. No card needed.</p>
      </div>

      {/* The coin */}
      <div className="relative mx-auto mt-2 w-full max-w-[32rem] lg:mt-0">
        {/* Biscuit, doing the maths */}
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 bottom-16 z-20 hidden w-32 lg:block xl:-right-36 xl:w-40">
          <p className="relative mb-2 w-fit rounded-[18px] rounded-br-[6px] bg-white px-4 py-2 text-[15px] font-medium text-black shadow-[0_10px_30px_-12px_rgba(0,0,0,0.3)]">{say}</p>
          {/* eslint-disable-next-line @next/next/no-img-element -- static art from the app */}
          <img src="/cat/biscuit.png" alt="" width={520} height={480} className="w-full" />
        </div>

        <svg
          ref={svg}
          viewBox={`0 0 ${S} ${S}`}
          role="img"
          aria-label={`A bill of ${format(cur, cur.total)} split ${n} ${n === 1 ? "way" : "ways"}${each ? `: ${each}` : ""}.`}
          className="relative z-10 w-full cursor-crosshair select-none [touch-action:pan-y]"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerLeave={onUp}
        >
          <defs>
            <radialGradient id="coin" cx="150" cy="120" r="260" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3FE6D2" />
              <stop offset="45%" stopColor="#0E8F86" />
              <stop offset="100%" stopColor="#063E3A" />
            </radialGradient>
            <filter id="lift" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#063E3A" floodOpacity="0.35" />
            </filter>
            <linearGradient id="edge" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.05" />
            </linearGradient>
          </defs>

          <g key={`${flip}`} className="pg-coin-flip" style={{ transformOrigin: `${C}px ${C}px` }}>
            {parts.map((part, i) => {
              const a = mid(i, n)
              const gap = n > 1 ? 9 : 0
              return (
                <g key={`${n}-${i}`} className="pg-wedge" style={{ ["--dx" as string]: `${Math.cos(a) * gap}px`, ["--dy" as string]: `${Math.sin(a) * gap}px` }}>
                  <path d={wedge(i, n)} fill="url(#coin)" filter="url(#lift)" />
                  <path d={wedge(i, n)} fill="none" stroke="url(#edge)" strokeWidth="2" />
                  {n === 1 ? (
                    <>
                      <circle cx={C} cy={C} r={R - 16} fill="none" stroke="#FFFFFF" strokeOpacity="0.22" strokeDasharray="2 6" />
                      <text x={C} y={C - 34} textAnchor="middle" fill="#FFFFFF" fillOpacity="0.75" fontSize="16" fontWeight="600" letterSpacing="2">THE BILL</text>
                      <text x={C} y={C + 18} textAnchor="middle" fill="#FFFFFF" fontSize={cur.sign.length > 2 ? 40 : 52} fontWeight="700" className="font-display tabular-nums">{format(cur, cur.total)}</text>
                      <text x={C} y={C + 52} textAnchor="middle" fill="#FFFFFF" fillOpacity="0.7" fontSize="15">Swipe across to split</text>
                    </>
                  ) : (
                    <text
                      x={C + Math.cos(a) * R * 0.58}
                      y={C + Math.sin(a) * R * 0.58 + 7}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize={n <= 3 ? 24 : n <= 4 ? 21 : 17}
                      fontWeight="700"
                      className="font-display tabular-nums"
                    >
                      {format(cur, part)}
                    </text>
                  )}
                </g>
              )
            })}
          </g>

          {/* The blade */}
          {blade && <line key={blade.k} x1={blade.x1} y1={blade.y1} x2={blade.x2} y2={blade.y2} className="pg-blade" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />}
          {trail && <polyline points={trail} fill="none" stroke="#0B766F" strokeOpacity="0.55" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />}

          {/* Who gets which piece */}
          {n > 1 &&
            parts.map((_, i) => {
              const a = mid(i, n)
              const x = C + Math.cos(a) * (R + 30)
              const y = C + Math.sin(a) * (R + 30)
              return (
                <g key={`p-${n}-${i}`} className="pg-wedge">
                  <circle cx={x} cy={y} r="17" fill={TINT[i]} stroke="#FFFFFF" strokeWidth="3" />
                  <text x={x} y={y + 5} textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700">{PEOPLE[i][0]}</text>
                </g>
              )
            })}
        </svg>

        {/* The proof it adds up */}
        <p className="relative z-10 -mt-2 min-h-[1.5em] text-center text-[15px] text-[#3A3A3C]" aria-live="polite">
          {n === 1 ? (
            touched ? "Back to one bill. Swipe again." : " "
          ) : (
            <>
              <span className="font-semibold text-black">{PEOPLE.slice(0, n).join(", ")}</span> · {n} shares that add up to exactly {format(cur, cur.total)}
            </>
          )}
        </p>

        <div className="relative z-10 mt-4 flex flex-wrap items-center justify-center gap-2">
          <button type="button" onClick={() => { stopDemo(); setTouched(true); cut() }} className="rounded-full bg-black px-4 py-2 text-[14px] font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B766F]">
            {n >= MAX ? "Start over" : "Add a friend"}
          </button>
          <div role="radiogroup" aria-label="Currency" className="flex flex-wrap justify-center gap-1 rounded-full bg-white/70 p-1 ring-1 ring-black/[0.06]">
            {CURRENCIES.map((c) => (
              <button
                key={c.code}
                type="button"
                role="radio"
                aria-checked={code === c.code}
                aria-label={c.code}
                onClick={() => {
                  stopDemo()
                  if (n === 1) setN(4)
                  pickCurrency(c.code)
                  captureEvent("hero_currency", { code: c.code })
                }}
                className={`min-w-9 rounded-full px-2.5 py-1.5 text-[14px] font-semibold tabular-nums transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B766F] ${code === c.code ? "bg-[#0B766F] text-white" : "text-black hover:bg-black/[0.05]"}`}
              >
                {c.sign.trim()}
              </button>
            ))}
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}
