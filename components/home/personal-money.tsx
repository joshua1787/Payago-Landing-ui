"use client"

import { useState } from "react"

import { captureEvent } from "@/lib/analytics"
import { useLocalMoney } from "@/lib/use-local-money"
import { IPhone } from "@/components/home/iphone"

const CHOICES = ["Food", "Travel", "Shopping", "Bills"] as const

/** Personal tracking: paste a bank message, say what it was, see the day and the month. */
export function PersonalMoney() {
  const money = useLocalMoney()
  const india = money.symbol === "₹"
  const [picked, setPicked] = useState<string | null>(null)
  const sms = india
    ? "Rs.450.00 debited from A/c XX4821 on 30-Nov to SWIGGY. UPI Ref 4473. Not you? Call 1800..."
    : `You paid ${money.symbol}12.40 to ${money.cafe.toUpperCase()} with card ending 4821 on 30 Nov.`
  const amount = india ? "₹450" : `${money.symbol}12.40`
  const place = money.cafe
  const left = india ? (picked ? "₹190" : "₹640") : picked ? `${money.symbol}11.60` : `${money.symbol}24`

  return (
    <section id="personal" data-nav="dark" className="overflow-hidden bg-black px-6 py-28 text-white lg:py-40">
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="font-display text-[clamp(2.6rem,6.5vw,5.5rem)] font-semibold leading-[1] tracking-[-0.04em]">Your own money, in seconds a day.</h2>
          <p className="mt-6 max-w-[32rem] text-[clamp(1.1rem,1.8vw,1.35rem)] leading-[1.45] text-[#A1A1A6]">
            No bank login. Paste the message your bank sends, say what it was, and PayaGo keeps the running total. Then ask &ldquo;Can I buy this?&rdquo; and get a straight answer.
          </p>

          {/* The demo */}
          <div className="mt-10 max-w-[30rem]">
            <p className="text-[13px] text-[#8E8E93]">Message from your bank</p>
            <p className="mt-2 rounded-[18px] rounded-tl-[6px] bg-[#1C1C1E] px-4 py-3 text-[15px] leading-[1.45] text-[#D2D2D7] ring-1 ring-white/[0.06]">{sms}</p>

            <div className="mt-4 rounded-[22px] bg-white p-5 text-black">
              <div className="flex items-baseline justify-between">
                <p className="font-display text-[19px] font-semibold">{place}</p>
                <p className="font-display text-[22px] font-semibold tabular-nums">{amount}</p>
              </div>
              <p className="mt-1 text-[14px] text-[#6E6E73]">{picked ? `Saved as ${picked}. The message itself isn't kept.` : "PayaGo read the amount and place. What was it?"}</p>
              <div role="radiogroup" aria-label="What was it?" className="mt-4 flex flex-wrap gap-2">
                {CHOICES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    role="radio"
                    aria-checked={picked === c}
                    onClick={() => {
                      setPicked(c)
                      captureEvent("home_personal_demo_pick", { category: c })
                    }}
                    className={`rounded-full px-4 py-2 text-[14px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B766F] ${picked === c ? "bg-[#0B766F] text-white" : "bg-[#F2F2F7] text-black hover:bg-[#E5E5EA]"}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <p className="mt-6 font-display text-[clamp(2.6rem,6vw,4rem)] font-semibold leading-none tracking-[-0.03em] tabular-nums" aria-live="polite">
              {left}
              <span className="ml-3 align-middle text-[18px] font-medium tracking-normal text-[#A1A1A6]">left for today</span>
            </p>
          </div>
        </div>

        <IPhone className="mx-auto w-[74%] max-w-[20rem] lg:w-full">
          <div role="img" aria-label="Your own month in PayaGo: what's left today, spending by category and recent payments." className="aspect-[780/1600] bg-[#F7F7FA] px-[7%] pt-[6%] text-black">
            <p className="text-[clamp(10px,1.1vw,13px)] text-[#8E8E93]">Your November</p>
            <p className="font-display text-[clamp(22px,2.6vw,32px)] font-semibold tabular-nums tracking-[-0.02em]">{india ? "₹18,460" : `${money.symbol}742.30`}</p>
            <div className="mt-[5%] rounded-[14px] bg-[#0B766F] p-[6%] text-white">
              <p className="text-[clamp(9px,1vw,12px)] opacity-80">Left for today</p>
              <p className="font-display text-[clamp(20px,2.3vw,28px)] font-semibold tabular-nums">{left}</p>
            </div>
            <div className="mt-[6%] grid gap-[6px]">
              {(india
                ? [["Food", "₹6,240", 70, "#FF9F0A"], ["Rent share", "₹8,750", 100, "#0B766F"], ["Travel", "₹1,980", 28, "#0A84FF"], ["Shopping", "₹1,490", 22, "#BF5AF2"]]
                : [["Food", `${money.symbol}214.60`, 64, "#FF9F0A"], ["Rent share", `${money.symbol}450.00`, 100, "#0B766F"], ["Travel", `${money.symbol}48.20`, 20, "#0A84FF"], ["Shopping", `${money.symbol}29.50`, 14, "#BF5AF2"]]
              ).map(([label, amt, w, c]) => (
                <div key={label as string} className="rounded-[10px] bg-white px-[6%] py-[4%]">
                  <p className="flex justify-between text-[clamp(9px,1vw,12px)]"><span className="font-semibold">{label}</span><span className="tabular-nums">{amt}</span></p>
                  <div className="mt-1 h-[5px] rounded-full bg-[#EFEFF4]"><div className="h-[5px] rounded-full" style={{ width: `${w}%`, background: c as string }} /></div>
                </div>
              ))}
            </div>
            <p className="mt-[6%] text-[clamp(9px,1vw,12px)] font-semibold text-[#8E8E93]">Today</p>
            <div className="mt-1 divide-y divide-black/[0.05] rounded-[10px] bg-white px-[6%] text-[clamp(9px,1vw,12px)]">
              <p className="flex justify-between py-[3%]"><span>{place}</span><span className="tabular-nums">{picked ? amount : "Needs a category"}</span></p>
              <p className="flex justify-between py-[3%]"><span>{money.transit}</span><span className="tabular-nums">{india ? "₹200" : `${money.symbol}10.00`}</span></p>
            </div>
          </div>
        </IPhone>
      </div>
    </section>
  )
}
