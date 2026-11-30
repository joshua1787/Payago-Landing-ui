"use client"

import { useState } from "react"
import { Sparkles } from "lucide-react"

import { captureEvent } from "@/lib/analytics"
import { useLocalMoney } from "@/lib/use-local-money"

/** The AI, front and centre: ask your money a question, and what PayaGo noticed for you. */
export function AskPayaGo() {
  const money = useLocalMoney()
  const india = money.symbol === "₹"
  const QA: [string, string][] = india
    ? [
        ["What did I spend on Swiggy this month?", "₹3,870 across 9 orders."],
        ["How much did we spend on food in Goa?", "Your Goa group spent ₹12,800 on food. Your share was ₹3,200."],
        ["Who owes me the most?", "Ravi, ₹8,750 for Flat 3B rent."],
      ]
    : [
        [`What did I spend on ${money.food} this month?`, `${money.symbol}96.40 across 5 orders.`],
        ["How much did we spend on food in Barcelona?", `Your Barcelona group spent ${money.symbol}486 on food. Your share was ${money.symbol}121.50.`],
        ["Who owes me the most?", `Ravi, ${money.symbol}600 for Flat 3B rent.`],
      ]
  const noticed = india
    ? "Food is 46% of the Goa trip so far, mostly dinners."
    : "Food is 46% of the Barcelona trip so far, mostly dinners."
  const [q, setQ] = useState(0)

  return (
    <section id="ai" data-nav="light" className="bg-[#FBFBFD] px-6 py-28 lg:py-40">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#E8F5F3] px-3 py-1 text-[14px] font-semibold text-[#0B766F]">
          <Sparkles aria-hidden="true" className="h-4 w-4" /> Ask PayaGo
        </span>
        <h2 className="mt-6 font-display text-[clamp(2.6rem,6.5vw,5.5rem)] font-semibold leading-[1] tracking-[-0.04em] text-black">Ask your money anything.</h2>
        <p className="mx-auto mt-6 max-w-[34rem] text-[clamp(1.1rem,1.8vw,1.35rem)] leading-[1.45] text-[#6E6E73]">
          Ask in plain words. AI works out what you mean, then PayaGo adds up your real numbers, so the answer is exact.
        </p>
      </div>

      <div className="mx-auto mt-14 max-w-2xl">
        <div className="flex flex-wrap justify-center gap-2">
          {QA.map(([question], i) => (
            <button
              key={question}
              type="button"
              aria-pressed={q === i}
              onClick={() => {
                setQ(i)
                captureEvent("home_ask_demo", { index: i })
              }}
              className={`rounded-full px-4 py-2 text-[15px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B766F] ${q === i ? "bg-black text-white" : "bg-[#F2F2F7] text-black hover:bg-[#E5E5EA]"}`}
            >
              {question}
            </button>
          ))}
        </div>

        <div className="mt-10 space-y-3" aria-live="polite">
          <p className="ml-auto w-fit max-w-[85%] rounded-[22px] rounded-br-[6px] bg-[#0B766F] px-5 py-3 text-[17px] leading-[1.45] text-white">{QA[q][0]}</p>
          <p key={q} className="pg-rise w-fit max-w-[85%] rounded-[22px] rounded-bl-[6px] bg-white px-5 py-3 text-[19px] leading-[1.45] text-black ring-1 ring-black/[0.06]">{QA[q][1]}</p>
        </div>

        <div className="mt-12 rounded-[26px] border border-black/[0.06] bg-white p-6 text-left">
          <p className="flex items-center gap-2 text-[14px] font-semibold text-[#0B766F]">
            <Sparkles aria-hidden="true" className="h-4 w-4" /> PayaGo noticed
          </p>
          <p className="mt-2 text-[17px] leading-[1.5] text-black">{noticed}</p>
          <p className="mt-3 text-[14px] leading-[1.45] text-[#6E6E73]">Notes like this appear in your group chat as the spending builds up.</p>
        </div>
        <p className="mt-4 text-center text-[13px] text-[#8E8E93]">Example answers. Yours come from your own groups and spending.</p>
      </div>
    </section>
  )
}
