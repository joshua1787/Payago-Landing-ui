"use client"

import { useMemo, useState } from "react"

import { useLocalMoney } from "@/lib/use-local-money"

type Person = { name: string; paid: string }

/** Equal split of everything paid, settled in the fewest payments (largest debtor pays largest creditor). */
export function settle(people: { name: string; paid: number }[]) {
  const total = people.reduce((sum, p) => sum + p.paid, 0)
  const share = people.length ? total / people.length : 0
  const cents = people.map((p) => ({ name: p.name, bal: Math.round((p.paid - share) * 100) }))
  const owe = cents.filter((p) => p.bal < 0).map((p) => ({ ...p, bal: -p.bal })).sort((a, b) => b.bal - a.bal)
  const get = cents.filter((p) => p.bal > 0).sort((a, b) => b.bal - a.bal)
  const payments: { from: string; to: string; amount: number }[] = []
  let i = 0
  let j = 0
  while (i < owe.length && j < get.length) {
    const amount = Math.min(owe[i].bal, get[j].bal)
    if (amount > 0) payments.push({ from: owe[i].name, to: get[j].name, amount: amount / 100 })
    owe[i].bal -= amount
    get[j].bal -= amount
    if (owe[i].bal === 0) i++
    if (get[j].bal === 0) j++
  }
  return { total, share, payments }
}

export function SplitCalculator() {
  const money = useLocalMoney()
  const [people, setPeople] = useState<Person[]>([
    { name: "Asha", paid: "6000" },
    { name: "Ben", paid: "1500" },
    { name: "Chitra", paid: "0" },
    { name: "Dev", paid: "2500" },
  ])
  const fmt = (n: number) => `${money.symbol}${n.toLocaleString(money.numberLocale, { maximumFractionDigits: 2 })}`
  const result = useMemo(
    () => settle(people.filter((p) => p.name.trim()).map((p) => ({ name: p.name.trim(), paid: Math.max(0, Number(p.paid) || 0) }))),
    [people],
  )
  const update = (i: number, key: keyof Person, value: string) => setPeople((list) => list.map((p, k) => (k === i ? { ...p, [key]: value } : p)))

  const input = "min-w-0 rounded-xl border border-[#0F172A]/15 bg-white px-4 py-3 text-[16px] text-[#0F172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F86]"

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="rounded-[24px] border border-[#E6E8EF] bg-white p-6">
        <h2 className="font-display text-[20px] font-semibold text-[#0F172A]">Who paid what</h2>
        <ul className="mt-5 grid gap-3">
          {people.map((p, i) => (
            <li key={i} className="grid grid-cols-[1fr_8rem_auto] items-center gap-2">
              <label className="sr-only" htmlFor={`name-${i}`}>Name</label>
              <input id={`name-${i}`} className={input} value={p.name} onChange={(e) => update(i, "name", e.target.value)} placeholder="Name" />
              <label className="sr-only" htmlFor={`paid-${i}`}>Amount paid</label>
              <input id={`paid-${i}`} className={input} inputMode="decimal" value={p.paid} onChange={(e) => update(i, "paid", e.target.value.replace(/[^0-9.]/g, ""))} placeholder="0" />
              <button
                type="button"
                aria-label={`Remove ${p.name || "person"}`}
                onClick={() => setPeople((list) => list.filter((_, k) => k !== i))}
                className="h-10 w-10 rounded-full text-[20px] text-[#64748B] hover:bg-[#F4F6FB] disabled:opacity-30"
                disabled={people.length <= 2}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setPeople((list) => [...list, { name: "", paid: "0" }])}
          className="mt-4 rounded-full border border-[#0F172A]/15 px-5 py-2.5 text-[15px] font-semibold text-[#0F172A] hover:bg-[#F4F6FB]"
        >
          + Add person
        </button>
      </div>

      <div className="rounded-[24px] bg-[#08524D] p-6 text-white" aria-live="polite" data-testid="split-result">
        <p className="text-[15px] text-white/70">
          Total {fmt(result.total)} · {fmt(Math.round(result.share * 100) / 100)} each
        </p>
        <h2 className="mt-2 font-display text-[24px] font-semibold">
          {result.payments.length === 0 ? "Everyone's level." : `${result.payments.length} payment${result.payments.length === 1 ? " settles" : "s settle"} it`}
        </h2>
        <ul className="mt-5 grid gap-3">
          {result.payments.map((pay, i) => (
            <li key={i} className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 text-[16px]">
              <span>
                <strong>{pay.from}</strong> pays <strong>{pay.to}</strong>
              </span>
              <span className="font-display font-semibold tabular-nums text-[#FFD27A]">{fmt(pay.amount)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[14px] leading-[1.5] text-white/70">
          For a whole trip, put it in PayaGo: everyone adds bills as they go, splits can be unequal, and it keeps this worked out for you.
        </p>
        <a href="https://app.payago.in" className="mt-4 inline-block rounded-full bg-white px-6 py-3 font-display text-[15px] font-semibold text-[#08524D] hover:opacity-90">
          Save this trip in PayaGo, free
        </a>
      </div>
    </div>
  )
}
