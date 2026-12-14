"use client"

import { useEffect, useState } from "react"
import { useInView } from "@/lib/use-in-view"

// A small worked example: the total counts up, then splits four ways. It shows what the app does with a group order.
const PEOPLE = ["You", "Asha", "Meera", "Rohan"]

export function SplitTicker({ symbol, total }: { symbol: string; total: number }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.5)
  const [shown, setShown] = useState(0)
  const [split, setSplit] = useState(false)

  useEffect(() => {
    if (!seen) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(total)
      setSplit(true)
      return
    }
    const start = performance.now()
    const run = (now: number) => {
      const t = Math.min(1, (now - start) / 1200)
      setShown(Math.round(total * (1 - Math.pow(1 - t, 3))))
      if (t < 1) raf = requestAnimationFrame(run)
      else setSplit(true)
    }
    let raf = requestAnimationFrame(run)
    return () => cancelAnimationFrame(raf)
  }, [seen, total])

  const each = total / PEOPLE.length
  return (
    <div ref={ref} className="mt-8 max-w-[32rem] rounded-2xl border border-white/15 bg-white/[0.04] p-5">
      <p className="sr-only">
        Example: a group order of {symbol}
        {total} split four ways is {symbol}
        {each} each.
      </p>
      <div aria-hidden="true">
        <p className="text-[14px] text-white/70">Example: a group order for four</p>
        <p className="mt-1 font-display text-[44px] font-semibold leading-none tracking-[-0.03em] tabular-nums">
          {symbol}
          {shown}
        </p>
        <ul className="mt-5 grid grid-cols-4 gap-2">
          {PEOPLE.map((name, i) => (
            <li
              key={name}
              style={{ transitionDelay: `${i * 110}ms` }}
              className={`rounded-xl bg-[#1d2b27] px-2 py-3 text-center transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
                split ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              <span className="block text-[13px] text-white/70">{name}</span>
              <span className="mt-0.5 block font-display text-[20px] font-semibold tabular-nums text-[#6FE3D4]">
                {symbol}
                {each}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
