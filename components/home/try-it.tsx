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
    <section id="try" data-nav="dark" className="bg-black px-6 py-28 text-white lg:py-40">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="font-display text-[clamp(2.6rem,6.5vw,5.5rem)] font-semibold leading-[1] tracking-[-0.04em]">Type it like a message.</h2>
        <p className="mx-auto mt-6 max-w-[34rem] text-[clamp(1.1rem,1.8vw,1.35rem)] leading-[1.45] text-[#A1A1A6]">
          No forms. Send an amount in the group chat and it becomes a bill everyone can see. Try it here. Nothing is saved.
        </p>
      </div>

      <div className="mx-auto mt-14 max-w-xl">
        <form
          className="flex gap-2 rounded-full bg-[#1C1C1E] p-1.5 ring-1 ring-white/10 focus-within:ring-[#8B6CFF]"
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
            className="min-w-0 flex-1 bg-transparent px-5 text-[17px] text-white placeholder:text-[#6E6E73] focus:outline-none"
          />
          <button type="submit" className="rounded-full bg-[#6D4AE8] px-6 py-3 font-display text-[16px] font-semibold text-white hover:bg-[#7C5CFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
            Send
          </button>
        </form>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {money.expenseChips.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => send(chip)}
              className="rounded-full bg-white/[0.08] px-4 py-2 text-[14px] text-[#D2D2D7] transition-colors hover:bg-white/[0.14] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {chip}
            </button>
          ))}
        </div>
        <p aria-live="polite" data-testid="expense-note" className="mt-4 min-h-[1.6em] text-center text-[15px] text-[#A1A1A6]">
          {note}
        </p>

        <ul className="mt-8 grid gap-3">
          {(cards.length ? cards : money.orbitCards.map((c) => ({ label: c.label, amount: c.amount, share: c.detail.replace(" each", "") }))).map((card, i) => (
            <li key={`${card.label}-${i}`} className="flex items-center justify-between rounded-[22px] bg-[#1C1C1E] px-6 py-5 ring-1 ring-white/[0.06]">
              <div className="text-left">
                <p className="font-display text-[18px] font-semibold">{card.label}</p>
                <p className="mt-1 text-[14px] text-[#A1A1A6]">{card.share} each for Sam, Priya, Tom and you</p>
              </div>
              <p className="font-display text-[20px] font-semibold tabular-nums">{card.amount}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
