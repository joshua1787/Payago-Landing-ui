"use client"

import Link from "next/link"
import { Infinity as Unlimited, Mic, ShoppingBag, Zap } from "lucide-react"

import { useLocalMoney } from "@/lib/use-local-money"

/** Right under the hero: the reasons people pick PayaGo, in one line each. */
export function WhySwitch() {
  const money = useLocalMoney()
  const india = money.symbol === "₹"
  const items = [
    { icon: Unlimited, title: "No daily limit", body: "Add every bill. Every core feature is free." },
    { icon: ShoppingBag, title: india ? "Paste a Swiggy order" : "Paste a Deliveroo order", body: "It reads every item and shares the delivery fairly." },
    { icon: Mic, title: india ? "Say it in Hinglish" : "Just say it", body: "Tell the cat what you paid. It does the rest." },
    { icon: Zap, title: india ? "Settle by UPI" : "Fewest payments", body: india ? "GPay, PhonePe or Paytm opens with the amount ready." : "Everyone's debts untangled into as few payments as possible." },
  ]
  return (
    <section data-nav="light" className="border-y border-black/[0.06] bg-white px-6 py-14">
      <div className="mx-auto max-w-6xl">
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex gap-4">
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-2xl bg-[#E8F5F3] text-[#0B766F]">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-[17px] font-semibold text-black">{title}</p>
                <p className="mt-1 text-[15px] leading-[1.45] text-[#6E6E73]">{body}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center text-[15px] text-[#6E6E73]">
          Coming from another split app?{" "}
          <Link href="/splitwise-alternative/" className="font-semibold text-[#0B766F] underline-offset-4 hover:underline">
            See how PayaGo compares
          </Link>
        </p>
      </div>
    </section>
  )
}
