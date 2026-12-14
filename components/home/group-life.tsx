"use client"

import { useState } from "react"

import { useLocalMoney } from "@/lib/use-local-money"

const TYPES = ["Roommates", "Trip", "Friends", "Couple", "Family", "Office"]

/** The group itself: types, invites, polls, timeline, admins, photos. */
export function GroupLife() {
  const money = useLocalMoney()
  const india = money.symbol === "₹"
  const [type, setType] = useState("Roommates")
  const [vote, setVote] = useState<string | null>(null)
  const options = india ? ["Biryani", "Pizza", "South Indian"] : ["Pizza", "Thai", "Burgers"]
  const votes: Record<string, number> = { [options[0]]: 2, [options[1]]: 1, [options[2]]: 1 }
  if (vote) votes[vote]++

  const tile = "rounded-[30px] bg-white p-8 ring-1 ring-black/[0.06] sm:p-9"
  const h3 = "font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-black"
  const p = "mt-3 text-[16px] leading-[1.5] text-[#6E6E73]"

  return (
    <section id="groups" data-nav="light" className="bg-[#F5F5F7] px-4 py-28 sm:px-6 lg:py-40">
      <div className="mx-auto max-w-6xl">
        <h2 className="mx-auto max-w-3xl text-center font-display text-[clamp(2.6rem,6.5vw,5.5rem)] font-semibold leading-[1] tracking-[-0.04em] text-black">A group chat that keeps the accounts.</h2>
        <p className="mx-auto mt-6 max-w-[34rem] text-center text-[clamp(1.1rem,1.8vw,1.35rem)] leading-[1.45] text-[#6E6E73]">Talk, plan and split in the same place. Every bill is a card in the conversation.</p>

        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          <div className={`${tile} lg:col-span-2`}>
            <h3 className={h3}>A group for every kind of sharing.</h3>
            <p className={p}>Pick what it&apos;s for when you start, and PayaGo sets it up to suit.</p>
            <div className="mt-6 flex flex-wrap gap-2" role="radiogroup" aria-label="Group type">
              {TYPES.map((t) => (
                <button key={t} type="button" role="radio" aria-checked={type === t} onClick={() => setType(t)} className={`rounded-full px-4 py-2 text-[14px] font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B766F] ${type === t ? "bg-black text-white" : "bg-[#F2F2F7] text-black hover:bg-[#E5E5EA]"}`}>
                  {t}
                </button>
              ))}
            </div>
            <p className="mt-4 text-[15px] text-[#3A3A3C]" aria-live="polite">
              {type === "Roommates" && (india ? "Rent, current bill, Wi-Fi, maid and milk, settled once a month." : "Rent, energy, broadband and the shop, settled once a month.")}
              {type === "Trip" && "Hotels, cabs, dinners and a shared kitty, day by day."}
              {type === "Friends" && "Nights out, gifts and tickets, without keeping score in your head."}
              {type === "Couple" && "Shared life costs, split however suits the two of you."}
              {type === "Family" && "Family dinners, festivals and home costs, in one place."}
              {type === "Office" && "Team lunches and shared orders, split by who had what."}
            </p>
          </div>

          <div className={tile}>
            <h3 className={h3}>What should we order?</h3>
            <p className={p}>Start a meal poll in the chat.</p>
            <ul className="mt-5 grid gap-2">
              {options.map((o) => (
                <li key={o}>
                  <button type="button" onClick={() => setVote(o)} aria-pressed={vote === o} className={`flex w-full items-center justify-between rounded-[14px] px-4 py-2.5 text-[15px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B766F] ${vote === o ? "bg-[#0B766F] text-white" : "bg-[#F2F2F7] text-black"}`}>
                    <span>{o}</span>
                    <span className="tabular-nums">{votes[o]}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className={tile}>
            <h3 className={h3}>Friends join from a link.</h3>
            <p className={p}>Share it on WhatsApp or as a QR code. They can see the group, and even mark what they&apos;ve paid, before they sign up.</p>
          </div>
          <div className={tile}>
            <h3 className={h3}>Day by day.</h3>
            <p className={p}>A timeline of the group, so you can see exactly what happened on which day of the trip or month.</p>
          </div>
          <div className={tile}>
            <h3 className={h3}>Admins, photos, tidy-ups.</h3>
            <p className={p}>Make co-admins, add a group photo, move an expense to the right group, and report or block if you ever need to.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
