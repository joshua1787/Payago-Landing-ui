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
        <h2 className="mx-auto max-w-3xl text-center font-display text-[clamp(2.6rem,6.5vw,5.5rem)] font-semibold leading-[1] tracking-[-0.04em] text-black">Settling up, without the awkward bit.</h2>
        <div className="mt-16 grid gap-4 lg:grid-cols-2">
          <div className={`${tile} bg-[#E8F5F3]`}>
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
                <p className="font-semibold text-black">Ravi pays Asha</p>
                <p className="text-[14px] text-[#6E6E73]">{step === 0 ? "Open" : step === 1 ? "Ravi says paid, waiting for Asha" : "Confirmed by Asha"}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-display text-[18px] font-semibold tabular-nums">{f(india ? 2500 : 25)}</span>
                <button
                  type="button"
                  onClick={() => setStep((s) => (s + 1) % 3)}
                  className={`rounded-full px-4 py-2 text-[14px] font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B766F] ${step === 2 ? "bg-[#30D158]" : "bg-black"}`}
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
              <p className="mt-0.5 text-[15px] text-black">Meena, you owe Asha {f(india ? 2100 : 21)} for the {india ? "Goa" : "Barcelona"} trip. Settle up?</p>
            </div>
          </div>

          <div className={`${tile} bg-black text-white`}>
            <h3 className={h3}>Fewest payments.</h3>
            <p className="mt-3 max-w-[26rem] text-[17px] leading-[1.5] text-[#A1A1A6]">Everyone owes everyone after a trip. PayaGo nets it all out, so six debts become two payments.</p>
            <svg viewBox="0 0 320 150" className="mt-6 w-full max-w-[22rem]" role="img" aria-label="Six crossing debts between four friends become two payments.">
              {[["M60 35 L260 35"], ["M60 35 L60 115"], ["M60 35 L260 115"], ["M260 35 L60 115"], ["M260 35 L260 115"], ["M60 115 L260 115"]].map(([d], i) => (
                <path key={i} d={d} stroke="#FF6B6B" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="4 5" />
              ))}
              <path d="M60 115 L60 52" stroke="#30D158" strokeWidth="5" strokeLinecap="round" />
              <path d="M260 52 L260 115" stroke="#30D158" strokeWidth="5" strokeLinecap="round" />
              {[["Asha", 60, 35], ["Ravi", 260, 35], ["Meena", 60, 115], ["You", 260, 115]].map(([n, x, y]) => (
                <g key={n as string}>
                  <circle cx={x as number} cy={y as number} r="22" fill="#1C1C1E" stroke="white" strokeOpacity="0.2" />
                  <text x={x as number} y={(y as number) + 5} textAnchor="middle" className="fill-white text-[12px] font-semibold">{n}</text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
