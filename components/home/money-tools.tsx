"use client"

import { useState } from "react"

import { useLocalMoney } from "@/lib/use-local-money"

/** The rest of your own money: Ask PayaGo, Can I buy this, rules, income, month and year. */
export function MoneyTools() {
  const money = useLocalMoney()
  const india = money.symbol === "₹"
  const f = (v: number) => `${money.symbol}${v.toLocaleString(money.numberLocale, india ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  const QA = india
    ? [
        ["How much did we spend on food in Goa?", `Your Goa group spent ${f(12800)} on food. Your share was ${f(3200)}.`],
        ["What did I spend on Swiggy this month?", `${f(3870)} across 9 orders this month.`],
        ["Who owes me the most?", `Karthik, ${f(8750)} for Flat 3B.`],
      ]
    : [
        ["How much did we spend on food in Barcelona?", `Your Barcelona group spent ${f(486)} on food. Your share was ${f(121.5)}.`],
        [`What did I spend on ${money.food} this month?`, `${f(96.4)} across 5 orders this month.`],
        ["Who owes me the most?", `Sara, ${f(600)} for Flat 3B.`],
      ]
  const [q, setQ] = useState(0)
  const [buy, setBuy] = useState<null | boolean>(null)

  const tile = "rounded-[30px] p-8 sm:p-9"
  const h3 = "font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-black"
  const p = "mt-3 text-[16px] leading-[1.5] text-[#6E6E73]"

  return (
    <section data-nav="light" className="bg-[#FBFBFD] px-4 py-28 sm:px-6 lg:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-4 lg:grid-cols-3">
          {/* Ask PayaGo */}
          <div className={`${tile} bg-white ring-1 ring-black/[0.06] lg:col-span-2`}>
            <h3 className={h3}>Ask PayaGo anything.</h3>
            <p className={p}>Ask in plain words. AI works out what you mean, and PayaGo adds up the real numbers, so the answer is exact.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {QA.map(([question], i) => (
                <button key={i} type="button" onClick={() => setQ(i)} aria-pressed={q === i} className={`rounded-full px-4 py-2 text-left text-[14px] font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B766F] ${q === i ? "bg-black text-white" : "bg-[#F2F2F7] text-black hover:bg-[#E5E5EA]"}`}>
                  {question}
                </button>
              ))}
            </div>
            <p aria-live="polite" className="mt-5 rounded-[18px] rounded-tl-[6px] bg-[#E8F5F3] px-5 py-4 text-[17px] leading-[1.45] text-black">{QA[q][1]}</p>
            <p className="mt-2 text-[12px] text-[#8E8E93]">Example answers. Yours come from your own groups.</p>
          </div>

          {/* Can I buy this */}
          <div className={`${tile} bg-[#E9F8EE]`}>
            <h3 className={h3}>Can I buy this?</h3>
            <p className="mt-3 text-[16px] leading-[1.5] text-[#4A5A4F]">A straight answer from your budget and bills. If PayaGo doesn&apos;t know enough yet, it says so.</p>
            <div className="mt-6 rounded-[18px] bg-white p-4">
              <p className="text-[15px] text-black">{india ? "Sneakers, ₹4,999" : `Trainers, ${money.symbol}89`}</p>
              <div className="mt-3 flex gap-2">
                <button type="button" onClick={() => setBuy(true)} className="rounded-full bg-black px-4 py-2 text-[14px] font-semibold text-white">Ask</button>
              </div>
              {buy && <p aria-live="polite" className="mt-3 text-[15px] leading-[1.45] text-[#14804A]"><span className="block text-[12px] text-[#8E8E93]">Example</span>Yes, but it leaves {india ? "₹1,240" : `${money.symbol}31`} for the rest of the month after rent and bills.</p>}
            </div>
          </div>

          <div className={`${tile} bg-white ring-1 ring-black/[0.06]`}>
            <h3 className={h3}>Rules that sort themselves.</h3>
            <p className={p}>Tell PayaGo once: {india ? "Swiggy is always Food, the electricity bill goes to Flat 3B." : `${money.cafe} is always Food, the energy bill goes to Flat 3B.`} Next time it&apos;s done.</p>
          </div>
          <div className={`${tile} bg-white ring-1 ring-black/[0.06]`}>
            <h3 className={h3}>Money in, money out.</h3>
            <p className={p}>Add your salary or other income and see what came in against what went out, each month.</p>
          </div>
          <div className={`${tile} bg-white ring-1 ring-black/[0.06]`}>
            <h3 className={h3}>Your month. Your year.</h3>
            <p className={p}>A clear summary of every month and the whole year, with a short note on what changed. Get it on the 1st if you like.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
