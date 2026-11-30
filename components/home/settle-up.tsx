"use client"

import { useState } from "react"

import { useLocalMoney } from "@/lib/use-local-money"

const tile = "rounded-[30px] p-8 sm:p-9"
const h3 = "font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold leading-[1.05] tracking-[-0.03em]"

/** After the untangle: how people actually pay and close the loop. */
export function SettleUp() {
  const money = useLocalMoney()
  const india = money.symbol === "₹"
  const f = (v: number) => `${money.symbol}${v.toLocaleString(money.numberLocale)}`
  const [step, setStep] = useState(0) // 0 owe, 1 declared, 2 confirmed

  return (
    <section data-nav="light" className="bg-white px-4 py-28 sm:px-6 lg:py-40">
      <div className="mx-auto max-w-6xl">
        <h2 className="mx-auto max-w-3xl text-center font-display text-[clamp(2.6rem,6.5vw,5.5rem)] font-semibold leading-[1] tracking-[-0.04em] text-black">Then everyone settles.</h2>
        <div className="mt-16 grid gap-4 lg:grid-cols-2">
          <div className={`${tile} bg-[#F0EBFF]`}>
            <h3 className={`${h3} text-black`}>{india ? "Pay by UPI." : "Pay your way."}</h3>
            <p className="mt-3 max-w-[26rem] text-[17px] leading-[1.5] text-[#4A4A55]">
              {india ? "Tap Pay and GPay, PhonePe or Paytm opens with your friend's UPI ID and the amount ready." : "Pay each other the way you already do, by bank transfer or card, then mark it paid."}
            </p>
            {india && (
              <div className="mt-8 flex gap-2">
                {["GPay", "PhonePe", "Paytm"].map((a) => (
                  <span key={a} className="rounded-[14px] bg-white px-4 py-3 text-[15px] font-semibold text-black shadow-sm">{a}</span>
                ))}
              </div>
            )}
          </div>

          <div className={`${tile} bg-[#F5F5F7]`}>
            <h3 className={`${h3} text-black`}>I&apos;ve paid. Confirmed.</h3>
            <p className="mt-3 max-w-[26rem] text-[17px] leading-[1.5] text-[#6E6E73]">The payer taps I&apos;ve paid, the person owed confirms, and the debt gets its tick. Try it.</p>
            <div className="mt-8 flex items-center justify-between rounded-[20px] bg-white p-4 shadow-sm">
              <div>
                <p className="font-semibold text-black">Ben pays Dev</p>
                <p className="text-[14px] text-[#6E6E73]">{step === 0 ? "Open" : step === 1 ? "Ben says paid, waiting for Dev" : "Confirmed by Dev"}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-display text-[18px] font-semibold tabular-nums">{f(india ? 2500 : 25)}</span>
                <button
                  type="button"
                  onClick={() => setStep((s) => (s + 1) % 3)}
                  className={`rounded-full px-4 py-2 text-[14px] font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AE8] ${step === 2 ? "bg-[#30D158]" : "bg-black"}`}
                >
                  {step === 0 ? "I've paid" : step === 1 ? "Confirm" : "✓ Paid"}
                </button>
              </div>
            </div>
            {step === 2 && <p className="mt-3 text-center font-display text-[18px] font-semibold text-[#14804A]">All square! 🎉</p>}
          </div>

          <div className={`${tile} bg-[#FFF1E6]`}>
            <h3 className={`${h3} text-black`}>Ask for me.</h3>
            <p className="mt-3 max-w-[26rem] text-[17px] leading-[1.5] text-[#5C4A3D]">Someone slow to pay? One tap and PayaGo sends a friendly reminder, so you&apos;re never the one chasing. Never more than once every three days.</p>
            <div className="mt-8 max-w-[24rem] rounded-[20px] bg-white/90 p-4 shadow-sm">
              <p className="flex justify-between text-[13px] text-[#6E6E73]"><span className="font-semibold text-black">PayaGo</span><span>now</span></p>
              <p className="mt-0.5 text-[15px] text-black">Ben, you owe Dev {f(india ? 2500 : 25)} for the {india ? "Goa" : "Barcelona"} trip. Settle up?</p>
            </div>
          </div>

          <div className={`${tile} bg-black text-white`}>
            <h3 className={h3}>The trip kitty.</h3>
            <p className="mt-3 max-w-[26rem] text-[17px] leading-[1.5] text-[#A1A1A6]">Everyone puts money in, one person holds the pot and pays from it, and hands it over if they leave early. Top-ups aren&apos;t counted as spending.</p>
            <div className="mt-8 rounded-[20px] bg-[#1C1C1E] p-5 ring-1 ring-white/[0.06]">
              <p className="text-[13px] text-[#A1A1A6]">Kitty, held by Asha</p>
              <p className="font-display text-[36px] font-semibold leading-tight tabular-nums">{f(india ? 7400 : 148)}</p>
              <div className="mt-3 grid gap-1.5 text-[14px] text-[#D2D2D7]">
                <p className="flex justify-between"><span>In from 4 friends</span><span className="tabular-nums text-[#30D158]">+{f(india ? 12000 : 240)}</span></p>
                <p className="flex justify-between"><span>Paid from kitty: fuel</span><span className="tabular-nums">−{f(india ? 3200 : 60)}</span></p>
                <p className="flex justify-between"><span>Paid from kitty: lunch</span><span className="tabular-nums">−{f(india ? 1400 : 32)}</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
