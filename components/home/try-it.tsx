"use client"

import { useState } from "react"

import { captureEvent } from "@/lib/analytics"
import { formatDemoMoney, readDemoExpense } from "@/lib/demo-expense"
import { useLocalMoney } from "@/lib/use-local-money"

type Card = { label: string; amount: string; share: string }

/** Type a bill the way you'd say it and watch it become a split card. Runs in the browser, saves nothing. */
export function TryIt() {
  const money = useLocalMoney()
  const [draft, setDraft] = useState("")
  const [cards, setCards] = useState<Card[]>([])
  const [note, setNote] = useState("Try one of these, or type your own.")

  const send = (text: string) => {
    const message = text.trim()
    if (!message) return
    setDraft("")
    captureEvent("home_expense_demo_send")
    const expense = readDemoExpense(message, money.symbol)
    if (!expense) {
      setNote(`"${message}" reads as chat, so it stays chat.`)
      return
    }
    const share = formatDemoMoney(expense.amount / 4, expense.symbol)
    setCards((list) => [{ label: expense.label, amount: formatDemoMoney(expense.amount, expense.symbol), share }, ...list].slice(0, 3))
    setNote(`Sam, Priya and Tom each owe you ${share}.`)
  }

  return (
    <section id="try" className="bg-[#FAFAF8] px-6 py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-[clamp(2.1rem,4.4vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#0F172A]">
            Type it the way you&apos;d say it.
          </h2>
          <p className="mt-5 max-w-[32rem] text-[18px] leading-[1.6] text-[#475569]">
            No forms. Send a message with an amount in the group chat and it becomes a bill everyone can see. Try it here, nothing is saved.
          </p>
          <form
            className="mt-7 flex max-w-[30rem] gap-2"
            onSubmit={(event) => {
              event.preventDefault()
              send(draft)
            }}
          >
            <label htmlFor="expense-input" className="sr-only">
              Type an expense
            </label>
            <input
              id="expense-input"
              autoComplete="off"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Type an expense"
              className="min-w-0 flex-1 rounded-full border border-[#0F172A]/15 bg-white px-5 py-3 text-[16px] text-[#0F172A] placeholder:text-[#64748B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
            />
            <button type="submit" className="rounded-full bg-[#0F172A] px-6 py-3 font-display text-[15px] font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]">
              Send
            </button>
          </form>
          <div className="mt-3 flex flex-wrap gap-2">
            {money.expenseChips.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => send(chip)}
                className="rounded-full border border-[#0F172A]/10 bg-white px-3 py-1.5 text-[13px] text-[#334155] transition-colors hover:bg-[#F4F6FB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
              >
                {chip}
              </button>
            ))}
          </div>
          <p aria-live="polite" data-testid="expense-note" className="mt-3 min-h-[1.6em] text-[14px] text-[#475569]">
            {note}
          </p>
        </div>

        <div className="rounded-[28px] border border-[#E6E8EF] bg-[linear-gradient(160deg,#F4F1FF,#FFF3E2)] p-5 sm:p-7">
          <p className="text-[13px] font-medium text-[#64748B]">Trip group · 4 people</p>
          <ul className="mt-4 grid gap-3">
            {(cards.length ? cards : money.orbitCards.map((c) => ({ label: c.label, amount: c.amount, share: c.detail.replace(" each", "") }))).map((card, i) => (
              <li key={`${card.label}-${i}`} className="flex items-center justify-between rounded-2xl border border-[#E6E8EF] bg-white px-5 py-4 shadow-[0_10px_30px_-20px_rgba(27,33,80,0.4)]">
                <div>
                  <p className="font-display text-[17px] font-semibold text-[#0F172A]">{card.label}</p>
                  <p className="mt-0.5 text-[13px] text-[#64748B]">{card.share} each · Sam, Priya, Tom and you</p>
                </div>
                <p className="font-display text-[18px] font-semibold tabular-nums text-[#0F172A]">{card.amount}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
