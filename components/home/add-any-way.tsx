"use client"

import { useState } from "react"
import { Camera, MessageSquareText, Mic, ShoppingBag } from "lucide-react"

import { captureEvent } from "@/lib/analytics"
import { formatDemoMoney, readDemoExpense } from "@/lib/demo-expense"
import { useLocalMoney } from "@/lib/use-local-money"

type Card = { label: string; amount: string; share: string }
const TABS = [
  { id: "type", label: "Type it", icon: MessageSquareText },
  { id: "say", label: "Say it", icon: Mic },
  { id: "scan", label: "Scan a bill", icon: Camera },
  { id: "order", label: "Paste an order", icon: ShoppingBag },
] as const
type Tab = (typeof TABS)[number]["id"]

/** Four ways to add an expense, each with a small working demo. Runs in the browser and saves nothing. */
export function AddAnyWay() {
  const money = useLocalMoney()
  const india = money.symbol === "₹"
  const [tab, setTab] = useState<Tab>("type")
  const [draft, setDraft] = useState("")
  const [cards, setCards] = useState<Card[]>([])
  const [note, setNote] = useState("Try one of these, or type your own.")
  const f = (v: number) => `${money.symbol}${v.toLocaleString(money.numberLocale, india ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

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
    setNote(`Asha, Ravi and Meena each owe you ${share}.`)
  }

  const shown = cards.length ? cards : money.orbitCards.slice(0, 2).map((c) => ({ label: c.label, amount: c.amount, share: c.detail.replace(" each", "") }))
  const panel = "mx-auto mt-10 max-w-xl"

  return (
    <section id="try" data-nav="dark" className="bg-black px-6 py-28 text-white lg:py-40">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="font-display text-[clamp(2.6rem,6.5vw,5.5rem)] font-semibold leading-[1] tracking-[-0.04em]">Add it any way you like.</h2>
        <p className="mx-auto mt-6 max-w-[34rem] text-[clamp(1.1rem,1.8vw,1.35rem)] leading-[1.45] text-[#A1A1A6]">
          Type it like a message, say it out loud, snap the bill or paste a food order. No forms.
        </p>
      </div>

      <div role="tablist" aria-label="Ways to add an expense" className="mx-auto mt-12 flex max-w-2xl flex-wrap justify-center gap-2">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            role="tab"
            type="button"
            aria-selected={tab === id}
            onClick={() => {
              setTab(id)
              captureEvent("home_add_tab", { tab: id })
            }}
            className={`flex items-center gap-2 rounded-full px-5 py-3 text-[15px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${tab === id ? "bg-white text-black" : "bg-white/[0.08] text-[#D2D2D7] hover:bg-white/[0.14]"}`}
          >
            <Icon aria-hidden="true" className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      {tab === "type" && (
        <div role="tabpanel" className={panel}>
          <form
            className="flex gap-2 rounded-full bg-[#1C1C1E] p-1.5 ring-1 ring-white/10 focus-within:ring-[#19E4CC]"
            onSubmit={(event) => {
              event.preventDefault()
              send(draft)
            }}
          >
            <label htmlFor="expense-input" className="sr-only">Type an expense</label>
            <input id="expense-input" autoComplete="off" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Type an expense" className="min-w-0 flex-1 bg-transparent px-5 text-[17px] text-white placeholder:text-[#6E6E73] focus:outline-none" />
            <button type="submit" className="rounded-full bg-[#0B766F] px-6 py-3 font-display text-[16px] font-semibold text-white hover:bg-[#0E8F86] focus:outline-none focus-visible:ring-2 focus-visible:ring-white">Send</button>
          </form>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {money.expenseChips.map((chip) => (
              <button key={chip} type="button" onClick={() => send(chip)} className="rounded-full bg-white/[0.08] px-4 py-2 text-[14px] text-[#D2D2D7] hover:bg-white/[0.14] focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                {chip}
              </button>
            ))}
          </div>
          <p aria-live="polite" data-testid="expense-note" className="mt-4 min-h-[1.6em] text-center text-[15px] text-[#A1A1A6]">{note}</p>
          <ul className="mt-6 grid gap-3">
            {shown.map((card, i) => (
              <li key={`${card.label}-${i}`} className="flex items-center justify-between rounded-[22px] bg-[#1C1C1E] px-6 py-5 ring-1 ring-white/[0.06]">
                <div className="text-left">
                  <p className="font-display text-[18px] font-semibold">{card.label}</p>
                  <p className="mt-1 text-[14px] text-[#A1A1A6]">{card.share} each for Asha, Ravi, Meena and you</p>
                </div>
                <p className="font-display text-[20px] font-semibold tabular-nums">{card.amount}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {tab === "say" && (
        <div role="tabpanel" className={panel}>
          <div className="flex items-end gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element -- static art */}
            <img src="/cat/biscuit.png" alt="Biscuit, the PayaGo cat" width={520} height={480} className="w-28 flex-none sm:w-36" />
            <p className="rounded-[22px] rounded-bl-[6px] bg-[#1C1C1E] px-5 py-4 text-left text-[17px] leading-[1.45] ring-1 ring-white/10">
              <span className="block text-[13px] text-[#8E8E93]">You said</span>
              {india ? "“Auto ka 180 maine diya, Ravi aur Meena ke saath”" : "“I got the cab, 24 quid, me Ravi and Meena”"}
            </p>
          </div>
          <div className="mt-4 rounded-[22px] bg-white px-6 py-5 text-left text-black">
            <p className="text-[13px] text-[#6E6E73]">Biscuit heard</p>
            <p className="mt-1 flex items-baseline justify-between font-display text-[20px] font-semibold">
              <span>{india ? "Auto" : "Cab"}</span>
              <span className="tabular-nums">{f(india ? 180 : 24)}</span>
            </p>
            <p className="mt-1 text-[15px] text-[#3A3A3C]">Paid by you, split with Ravi and Meena: {f(india ? 60 : 8)} each</p>
          </div>
          <p className="mt-5 text-center text-[15px] leading-[1.5] text-[#A1A1A6]">Tap the cat and talk. It understands everyday English and Hinglish, asks out loud if it missed who or how much, and reads it back before saving.</p>
        </div>
      )}

      {tab === "scan" && (
        <div role="tabpanel" className={`${panel} grid items-center gap-6 sm:grid-cols-[0.9fr_1.1fr]`}>
          <div className="mx-auto w-full max-w-[16rem] rotate-[-2deg] bg-[#FFFEFA] px-5 pb-6 pt-5 font-mono text-[13px] text-[#2C2C2E] shadow-[0_30px_60px_-30px_rgba(255,255,255,0.25)]">
            <p className="text-center font-sans font-bold">CAFE MADRAS</p>
            <div className="my-2 border-t border-dashed border-[#C7C7CC]" />
            {(india ? [["Masala dosa x2", 360], ["Filter coffee x3", 210], ["Vada", 90]] : [["Masala dosa x2", 18], ["Filter coffee x3", 10.5], ["Vada", 4.5]]).map(([n, v]) => (
              <p key={n as string} className="flex justify-between"><span>{n}</span><span>{f(v as number)}</span></p>
            ))}
            <p className="flex justify-between"><span>Service</span><span>{f(india ? 66 : 3.3)}</span></p>
            <div className="my-2 border-t border-dashed border-[#C7C7CC]" />
            <p className="flex justify-between font-bold"><span>TOTAL</span><span>{f(india ? 726 : 36.3)}</span></p>
          </div>
          <div className="text-left">
            <p className="font-display text-[22px] font-semibold">Snap it. It&apos;s one expense, split by item.</p>
            <p className="mt-3 text-[16px] leading-[1.55] text-[#A1A1A6]">PayaGo reads every line. Tap who had what, and the service charge is shared fairly on top. Works on the web too.</p>
          </div>
        </div>
      )}

      {tab === "order" && (
        <div role="tabpanel" className={panel}>
          <div className="flex flex-wrap justify-center gap-2">
            {(india ? ["Swiggy", "Zomato", "Zepto", "Blinkit", "BigBasket", "Instamart", "Uber"] : ["Deliveroo", "Uber Eats", "Uber"]).map((s) => (
              <span key={s} className="rounded-full bg-white/[0.08] px-4 py-2 text-[14px] font-semibold text-white">{s}</span>
            ))}
          </div>
          <div className="mt-6 rounded-[22px] bg-[#1C1C1E] p-5 text-left ring-1 ring-white/10">
            <p className="text-[13px] text-[#8E8E93]">Pasted from your {india ? "Swiggy" : "Deliveroo"} order</p>
            <div className="mt-3 grid gap-1.5 text-[15px] text-[#D2D2D7]">
              {(india ? [["Chicken biryani", 349, "Ravi"], ["Paneer tikka", 289, "Meena"], ["Butter naan x4", 160, "Everyone"]] : [["Chicken katsu", 13.5, "Ravi"], ["Tofu ramen", 12, "Meena"], ["Gyoza x2", 9, "Everyone"]]).map(([n, v, w]) => (
                <p key={n as string} className="flex justify-between gap-3"><span>{n} <span className="text-[#8E8E93]">· {w}</span></span><span className="tabular-nums">{f(v as number)}</span></p>
              ))}
              <p className="flex justify-between text-[#8E8E93]"><span>Delivery, taxes and tip, shared fairly</span><span className="tabular-nums">{f(india ? 102 : 4.5)}</span></p>
            </div>
          </div>
          <p className="mt-5 text-center text-[15px] leading-[1.5] text-[#A1A1A6]">Paste the screenshot, the email or the text. PayaGo reads it exactly, item by item, in a few seconds.</p>
        </div>
      )}
    </section>
  )
}
