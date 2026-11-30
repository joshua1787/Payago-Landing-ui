"use client"

import { useLocalMoney } from "@/lib/use-local-money"

/** The trip kitty: one person holds the pot. */
export function TripKitty() {
  const money = useLocalMoney()
  const india = money.symbol === "₹"
  const f = (v: number) => `${money.symbol}${v.toLocaleString(money.numberLocale)}`
  const tile = "rounded-[30px] p-8 sm:p-9"
  const h3 = "font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold leading-[1.05] tracking-[-0.03em]"
  return (
    <section data-nav="light" className="bg-white px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-3xl">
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
    </section>
  )
}
