"use client"

import { useEffect, useRef, useState } from "react"

import { useLocalMoney } from "@/lib/use-local-money"

// Four friends at the corners. Six real debts, which net out to two payments.
const P = {
  Asha: { x: 120, y: 90 },
  Ben: { x: 480, y: 90 },
  Chitra: { x: 120, y: 410 },
  Dev: { x: 480, y: 410 },
} as const
type Name = keyof typeof P

const TANGLE: { from: Name; to: Name; amount: number }[] = [
  { from: "Ben", to: "Asha", amount: 20 },
  { from: "Chitra", to: "Asha", amount: 30 },
  { from: "Asha", to: "Dev", amount: 5 },
  { from: "Chitra", to: "Ben", amount: 10 },
  { from: "Ben", to: "Dev", amount: 15 },
  { from: "Chitra", to: "Dev", amount: 5 },
]
const SETTLED: { from: Name; to: Name; amount: number }[] = [
  { from: "Chitra", to: "Asha", amount: 45 },
  { from: "Ben", to: "Dev", amount: 25 },
]

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const ease = (v: number) => {
  const t = clamp(v)
  return t * t * (3 - 2 * t)
}

/** Points a line from one friend to another, stopping short of each circle. */
function segment(from: Name, to: Name, bend: number, at = 0.5) {
  const a = P[from]
  const b = P[to]
  const dx = b.x - a.x
  const dy = b.y - a.y
  const len = Math.hypot(dx, dy)
  const ux = dx / len
  const uy = dy / len
  const r = 46
  const sx = a.x + ux * r
  const sy = a.y + uy * r
  const ex = b.x - ux * (r + 8)
  const ey = b.y - uy * (r + 8)
  const mx = (sx + ex) / 2 - uy * bend
  const my = (sy + ey) / 2 + ux * bend
  const u = 1 - at
  return { d: `M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`, lx: u * u * sx + 2 * u * at * mx + at * at * ex, ly: u * u * sy + 2 * u * at * my + at * at * ey }
}

/** The signature moment: as you scroll, six debts untangle into two payments. */
export function Untangle() {
  const money = useLocalMoney()
  const box = useRef<HTMLDivElement>(null)
  const [p, setP] = useState(0)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setP(1)
      return
    }
    let frame = 0
    const read = () => {
      frame = 0
      const el = box.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const span = rect.height - window.innerHeight
      setP(span <= 0 ? 1 : clamp(-rect.top / span))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }
    read()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  const out = ease((p - 0.2) / 0.3) // the tangle fades
  const inn = ease((p - 0.45) / 0.3) // the two payments draw
  const fmt = (n: number) => `${money.symbol}${(n * money.tripRate).toLocaleString(money.numberLocale)}`
  const count = inn > 0.5 ? 2 : 6

  return (
    <section ref={box} data-nav="dark" className="relative h-[260vh] bg-black text-white" aria-label="Six debts become two payments">
      <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center overflow-hidden px-6">
        <h2 className="text-center font-display text-[clamp(2.6rem,6.5vw,5.5rem)] font-semibold leading-[1] tracking-[-0.04em]">
          <span className="tabular-nums">{count === 6 ? "Six" : "Two"}</span> payments.
        </h2>
        <p className="mx-auto mt-5 max-w-[30rem] text-center text-[clamp(1.05rem,1.7vw,1.3rem)] leading-[1.45] text-[#A1A1A6]">
          {count === 6 ? "Four friends, one trip, and everyone owes someone. Keep scrolling." : "PayaGo nets it all out, so the group settles in the fewest payments possible."}
        </p>

        <svg viewBox="0 0 600 500" className="mt-8 w-full max-w-[34rem]" role="img" aria-label={`Six debts between Asha, Ben, Chitra and Dev become two payments: Chitra pays Asha ${fmt(45)}, Ben pays Dev ${fmt(25)}.`}>
          <defs>
            <marker id="ut-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill="#FF6B6B" />
            </marker>
            <marker id="ut-green" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill="#30D158" />
            </marker>
          </defs>

          <g style={{ opacity: 1 - out }}>
            {TANGLE.map((t, i) => {
              // The two diagonals cross in the middle, so their amounts sit apart.
              const s = segment(t.from, t.to, i % 2 ? 26 : -26, i === 2 ? 0.3 : i === 3 ? 0.3 : 0.5)
              return (
                <g key={i}>
                  <path d={s.d} fill="none" stroke="#FF6B6B" strokeWidth="2.5" strokeOpacity="0.85" markerEnd="url(#ut-red)" />
                  <text x={s.lx} y={s.ly} textAnchor="middle" dy="6" stroke="black" strokeWidth="8" strokeLinejoin="round" paintOrder="stroke" className="fill-[#FF9A9A] font-display text-[18px] font-semibold">
                    {fmt(t.amount)}
                  </text>
                </g>
              )
            })}
          </g>

          <g>
            {SETTLED.map((t, i) => {
              const s = segment(t.from, t.to, 0)
              return (
                <g key={i} style={{ opacity: inn }}>
                  <path d={s.d} fill="none" stroke="#30D158" strokeWidth="5" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - inn} markerEnd={inn > 0.95 ? "url(#ut-green)" : undefined} />
                  <rect x={s.lx - 44} y={s.ly - 19} width="88" height="38" rx="19" fill="#0C2A16" stroke="#30D158" strokeOpacity="0.6" />
                  <text x={s.lx} y={s.ly} textAnchor="middle" dy="6" className="fill-[#30D158] font-display text-[18px] font-semibold">
                    {fmt(t.amount)}
                  </text>
                </g>
              )
            })}
          </g>

          {(Object.keys(P) as Name[]).map((name) => (
            <g key={name}>
              <circle cx={P[name].x} cy={P[name].y} r="44" fill="#1C1C1E" stroke="white" strokeOpacity="0.14" />
              <text x={P[name].x} y={P[name].y} textAnchor="middle" dy="7" className="fill-white font-display text-[20px] font-semibold">
                {name}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </section>
  )
}
