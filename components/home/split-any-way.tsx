"use client"

import { useMemo, useState } from "react"

import { captureEvent } from "@/lib/analytics"
import { useLocalMoney } from "@/lib/use-local-money"

const PEOPLE = ["You", "Ravi", "Meena"] as const
type Person = (typeof PEOPLE)[number]
const TINT: Record<Person, string> = { You: "#0A84FF", Ravi: "#FF8A3D", Meena: "#1FB57A" }
const MODES = ["Item by item", "Equal", "Shares", "Exact"] as const
type Mode = (typeof MODES)[number]

/** Splits whole units of money so the shares always add back to the total. */
function shareOut(totalMinor: number, weights: number[]) {
  const sum = weights.reduce((a, b) => a + b, 0)
  if (!sum) return weights.map(() => 0)
  const raw = weights.map((w) => (totalMinor * w) / sum)
  const out = raw.map(Math.floor)
  let left = totalMinor - out.reduce((a, b) => a + b, 0)
  raw.map((r, i) => [r - Math.floor(r), i] as const).sort((a, b) => b[0] - a[0]).forEach(([, i]) => {
    if (left > 0) {
      out[i]++
      left--
    }
  })
  return out
}

export function SplitAnyWay() {
  const money = useLocalMoney()
  const india = money.symbol === "₹"
  const unit = india ? 1 : 100 // work in whole rupees or in pence
  const f = (minor: number) =>
    `${money.symbol}${(minor / unit).toLocaleString(money.numberLocale, india ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  const [mode, setMode] = useState<Mode>("Item by item")

  const items = useMemo(
    () =>
      india
        ? [
            { name: "Chicken biryani", price: 349, units: 1 },
            { name: "Paneer tikka", price: 289, units: 1 },
            { name: "Butter naan", price: 160, units: 4 },
            { name: "Mango lassi", price: 240, units: 3 },
          ]
        : [
            { name: "Chicken katsu", price: 1350, units: 1 },
            { name: "Tofu ramen", price: 1200, units: 1 },
            { name: "Gyoza", price: 900, units: 4 },
            { name: "Iced tea", price: 960, units: 3 },
          ],
    [india],
  )
  const extras = india ? 104 : 450 // delivery, taxes and tip
  const [had, setHad] = useState<Record<string, Record<Person, number>>>({
    0: { You: 0, Ravi: 1, Meena: 0 },
    1: { You: 0, Ravi: 0, Meena: 1 },
    2: { You: 2, Ravi: 1, Meena: 1 },
    3: { You: 1, Ravi: 1, Meena: 1 },
  })

  const totals = useMemo(() => {
    const food: Record<Person, number> = { You: 0, Ravi: 0, Meena: 0 }
    items.forEach((it, i) => {
      const portions = PEOPLE.map((p) => had[i]?.[p] ?? 0)
      shareOut(it.price, portions).forEach((v, k) => (food[PEOPLE[k]] += v))
    })
    const ex = shareOut(extras, PEOPLE.map((p) => food[p]))
    return PEOPLE.map((p, k) => ({ p, food: food[p], total: food[p] + ex[k] }))
  }, [had, items, extras])
  const grand = items.reduce((s, it) => s + it.price, 0) + extras

  const tap = (i: number, p: Person) => {
    captureEvent("home_item_split_tap")
    setHad((cur) => {
      const row = { ...cur[i] }
      const used = PEOPLE.reduce((s, q) => s + row[q], 0)
      const max = items[i].units
      // Tapping adds a portion; once all portions are taken, tapping that person again clears theirs.
      if (used < max) row[p] = row[p] + 1
      else row[p] = 0
      return { ...cur, [i]: row }
    })
  }

  return (
    <section id="split-ways" data-nav="light" className="bg-[#FBFBFD] px-4 py-28 sm:px-6 lg:py-40">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="font-display text-[clamp(2.6rem,6.5vw,5.5rem)] font-semibold leading-[1] tracking-[-0.04em] text-black">Split it any way. Fairly.</h2>
        <p className="mx-auto mt-6 max-w-[36rem] text-[clamp(1.1rem,1.8vw,1.35rem)] leading-[1.45] text-[#6E6E73]">
          Equal, exact amounts, shares, or item by item down to who had 3 of the 4 naans. Tax, delivery and tip are shared fairly, and the pennies always add up.
        </p>
      </div>

      <div role="tablist" aria-label="Ways to split" className="mx-auto mt-12 flex w-fit flex-wrap justify-center gap-1 rounded-full bg-[#F2F2F7] p-1">
        {MODES.map((m) => (
          <button key={m} role="tab" type="button" aria-selected={mode === m} onClick={() => setMode(m)} className={`rounded-full px-4 py-2 text-[14px] font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AE8] sm:px-5 ${mode === m ? "bg-white text-black shadow-sm" : "text-[#6E6E73] hover:text-black"}`}>
            {m}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-10 max-w-3xl">
        {mode === "Item by item" && (
          <div role="tabpanel" className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="rounded-[28px] bg-white p-5 ring-1 ring-black/[0.06] sm:p-6">
              <p className="text-[14px] text-[#6E6E73]">Tap a name to give them a portion.</p>
              <ul className="mt-4 divide-y divide-black/[0.06]">
                {items.map((it, i) => {
                  const used = PEOPLE.reduce((s, p) => s + (had[i]?.[p] ?? 0), 0)
                  return (
                    <li key={it.name} className="py-3.5">
                      <p className="flex justify-between text-[16px]">
                        <span className="font-semibold text-black">
                          {it.name}
                          {it.units > 1 && <span className="font-normal text-[#8E8E93]"> x{it.units}</span>}
                        </span>
                        <span className="tabular-nums text-black">{f(it.price)}</span>
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {PEOPLE.map((p) => {
                          const n = had[i]?.[p] ?? 0
                          return (
                            <button
                              key={p}
                              type="button"
                              onClick={() => tap(i, p)}
                              aria-pressed={n > 0}
                              aria-label={`${p} had ${n} of ${it.units} ${it.name}`}
                              className="rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AE8]"
                              style={n > 0 ? { background: TINT[p], color: "white" } : { background: "#F2F2F7", color: "#3A3A3C" }}
                            >
                              {p}
                              {it.units > 1 && n > 0 ? ` ${n} of ${it.units}` : ""}
                            </button>
                          )
                        })}
                        {used < it.units && <span className="self-center text-[12px] text-[#D93B3B]">{it.units - used} not given yet</span>}
                      </div>
                    </li>
                  )
                })}
                <li className="flex justify-between py-3.5 text-[15px] text-[#6E6E73]">
                  <span>Delivery, taxes and tip</span>
                  <span className="tabular-nums">{f(extras)}</span>
                </li>
              </ul>
            </div>
            <div className="self-start rounded-[28px] bg-black p-6 text-white lg:sticky lg:top-24" aria-live="polite" data-testid="item-split-result">
              <p className="text-[14px] text-[#A1A1A6]">Bill {f(grand)}</p>
              <ul className="mt-4 grid gap-3">
                {totals.map(({ p, total }) => (
                  <li key={p} className="flex items-center justify-between">
                    <span className="flex items-center gap-2.5 text-[16px]">
                      <span className="h-3 w-3 rounded-full" style={{ background: TINT[p] }} />
                      {p}
                    </span>
                    <span className="font-display text-[20px] font-semibold tabular-nums">{f(total)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-white/10 pt-4 text-[13px] leading-[1.5] text-[#A1A1A6]">Extras are shared in proportion to what each person ate. The shares add up to the bill exactly.</p>
            </div>
          </div>
        )}

        {mode !== "Item by item" && (
          <div role="tabpanel" className="rounded-[28px] bg-white p-6 ring-1 ring-black/[0.06] sm:p-8">
            {(() => {
              const total = india ? 35000 : 240000
              const rows =
                mode === "Equal"
                  ? { note: "Rent, split equally between four flatmates.", w: [1, 1, 1, 1] }
                  : mode === "Shares"
                    ? { note: "The big room pays 3 shares, the others 2 each. Set it once per group with Shares per person.", w: [3, 2, 2, 2] }
                    : { note: "Agreed amounts, entered exactly.", w: india ? [11000, 8000, 8000, 8000] : [75000, 55000, 55000, 55000] }
              const names = india ? ["You (big room)", "Arun", "Karthik", "Rahul"] : ["You (big room)", "Tom", "Sara", "Leo"]
              const out = mode === "Exact" ? rows.w : shareOut(total, rows.w)
              return (
                <>
                  <p className="text-[15px] text-[#6E6E73]">{rows.note}</p>
                  <p className="mt-1 font-display text-[22px] font-semibold text-black">Rent {f(total)}</p>
                  <div className="mt-5 flex h-4 overflow-hidden rounded-full">
                    {out.map((v, i) => (
                      <span key={i} style={{ width: `${(v / total) * 100}%`, background: ["#6D4AE8", "#A58BFF", "#C7B8FF", "#E2DAFF"][i] }} />
                    ))}
                  </div>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {out.map((v, i) => (
                      <li key={i} className="flex justify-between rounded-[14px] bg-[#F7F7FA] px-4 py-3 text-[15px]">
                        <span>{names[i]}{mode === "Shares" ? `, ${rows.w[i]} shares` : ""}</span>
                        <span className="font-semibold tabular-nums">{f(v)}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )
            })()}
          </div>
        )}
      </div>
    </section>
  )
}
