"use client"

import { useLocalMoney } from "@/lib/use-local-money"

const tile = "relative overflow-hidden rounded-[30px] p-8 sm:p-10"
const h3 = "font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-[1.05] tracking-[-0.03em]"
const body = "mt-3 max-w-[26rem] text-[17px] leading-[1.5]"

/** What PayaGo does, each tile showing a small piece of the real product rather than an icon. */
export function Features() {
  const money = useLocalMoney()
  const s = money.symbol
  const r = money.tripRate
  const n = (v: number) => `${s}${(v * r).toLocaleString(money.numberLocale)}`
  const cash = (v: number) => `${s}${(v * r).toLocaleString(money.numberLocale, r === 1 ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : {})}`

  return (
    <section id="features" className="bg-[#FBFBFD] px-4 py-28 sm:px-6 lg:py-40">
      <div className="mx-auto max-w-6xl">
        <h2 className="mx-auto max-w-3xl text-center font-display text-[clamp(2.6rem,6.5vw,5.5rem)] font-semibold leading-[1] tracking-[-0.04em] text-black">
          Everything a group needs. All free.
        </h2>

        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {/* Ask for me */}
          <div className={`${tile} bg-[#F0EBFF] lg:col-span-2`}>
            <h3 className={`${h3} text-black`}>Ask for me.</h3>
            <p className={`${body} text-[#4A4A55]`}>Someone slow to pay? One tap, and a friendly reminder comes from PayaGo instead of you.</p>
            <div className="mt-10 max-w-[25rem] rounded-[22px] bg-white/85 p-4 shadow-[0_30px_60px_-30px_rgba(76,45,180,0.45)] backdrop-blur">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#6D4AE8] font-display text-[15px] font-bold text-white">P</span>
                <div className="min-w-0 flex-1">
                  <p className="flex justify-between text-[13px] text-[#6E6E73]">
                    <span className="font-semibold text-black">PayaGo</span>
                    <span>now</span>
                  </p>
                  <p className="mt-0.5 text-[15px] leading-snug text-black">Ben, you owe Dev {n(25)} for the Goa trip. Settle up?</p>
                </div>
              </div>
            </div>
            <div className="mt-3 max-w-[25rem] translate-x-6 rounded-[22px] bg-white/85 p-4 shadow-[0_30px_60px_-30px_rgba(76,45,180,0.35)] backdrop-blur sm:translate-x-12">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#30D158] text-[17px] font-bold text-white">✓</span>
                <p className="text-[15px] leading-snug text-black">Ben settled {n(25)} with Dev. The Goa trip is all square.</p>
              </div>
            </div>
          </div>

          {/* Currencies */}
          <div className={`${tile} bg-black text-white`}>
            <h3 className={h3}>Any currency.</h3>
            <p className={`${body} text-[#A1A1A6]`}>Pounds, dollars, euros, rupees and dirhams.</p>
            <p aria-hidden="true" className="mt-10 font-display text-[clamp(3rem,6vw,4.5rem)] font-semibold leading-none tracking-[-0.02em] text-white/90">
              £ $ € ₹
            </p>
          </div>

          {/* Split any way */}
          <div className={`${tile} bg-white ring-1 ring-black/[0.06]`}>
            <h3 className={`${h3} text-black`}>Split any way.</h3>
            <p className={`${body} text-[#6E6E73]`}>Equally, by shares, or exact amounts, between everyone or just a few.</p>
            <div className="mt-8 inline-flex rounded-full bg-[#F2F2F7] p-1 text-[14px] font-semibold">
              <span className="rounded-full px-4 py-1.5 text-[#6E6E73]">Equal</span>
              <span className="rounded-full bg-white px-4 py-1.5 text-black shadow-sm">Shares</span>
              <span className="rounded-full px-4 py-1.5 text-[#6E6E73]">Exact</span>
            </div>
            <div className="mt-4 flex h-3 overflow-hidden rounded-full">
              <span className="w-[43%] bg-[#6D4AE8]" />
              <span className="w-[29%] bg-[#A58BFF]" />
              <span className="w-[28%] bg-[#D9CEFF]" />
            </div>
            <p className="mt-2 text-[13px] text-[#6E6E73]">Big room gets 3 shares, the others 2</p>
          </div>

          {/* Receipt */}
          <div className={`${tile} bg-white ring-1 ring-black/[0.06]`}>
            <h3 className={`${h3} text-black`}>Scan the receipt.</h3>
            <p className={`${body} text-[#6E6E73]`}>Snap the bill and PayaGo reads the total for you to check.</p>
            <div className="mx-auto mt-8 w-[78%] rotate-[-2deg] rounded-t-[6px] bg-[#FAFAF7] px-5 pb-6 pt-5 font-mono text-[12px] text-[#3A3A3C] shadow-[0_20px_40px_-20px_rgba(0,0,0,0.3)] [clip-path:polygon(0_0,100%_0,100%_94%,95%_100%,90%_94%,85%_100%,80%_94%,75%_100%,70%_94%,65%_100%,60%_94%,55%_100%,50%_94%,45%_100%,40%_94%,35%_100%,30%_94%,25%_100%,20%_94%,15%_100%,10%_94%,5%_100%,0_94%)]">
              <p className="flex justify-between"><span>2 × Thali</span><span>{cash(9)}</span></p>
              <p className="mt-1 flex justify-between"><span>Lime soda</span><span>{cash(2.5)}</span></p>
              <p className="mt-1 flex justify-between"><span>Dessert</span><span>{cash(4)}</span></p>
              <p className="mt-3 flex justify-between rounded-[4px] bg-[#6D4AE8]/12 px-1 py-0.5 font-semibold text-[#4C2DB4] outline outline-2 outline-[#6D4AE8]">
                <span>Total</span>
                <span>{cash(15.5)}</span>
              </p>
            </div>
          </div>

          {/* Join from a link */}
          <div className={`${tile} bg-[#E9F8EE]`}>
            <h3 className={`${h3} text-black`}>Join from a link.</h3>
            <p className={`${body} text-[#4A5A4F]`}>Share the group on WhatsApp. Friends join in their browser, no download needed.</p>
            <div className="mt-8 ml-auto max-w-[16rem] rounded-[18px] rounded-br-[6px] bg-[#D9FDD3] p-2 shadow-sm">
              <div className="rounded-[12px] bg-white/80 p-3">
                <p className="font-display text-[15px] font-semibold text-black">Goa trip on PayaGo</p>
                <p className="text-[12px] text-[#6E6E73]">Tap to join the group</p>
              </div>
              <p className="px-1 pt-1.5 text-[14px] text-black">Adding everything here 🙌</p>
            </div>
          </div>

          {/* Statements */}
          <div className={`${tile} bg-black text-white lg:col-span-3 lg:flex lg:items-center lg:justify-between lg:gap-12`}>
            <div>
              <h3 className={h3}>Clean statements.</h3>
              <p className={`${body} text-[#A1A1A6]`}>Download a PDF statement of your spending and activity whenever you need one.</p>
            </div>
            <div className="mt-10 w-full max-w-[22rem] rounded-[16px] bg-white p-5 text-black lg:mt-0">
              <p className="font-display text-[16px] font-semibold">Your November</p>
              <p className="text-[12px] text-[#8E8E93]">Statement, 42 payments</p>
              <div className="mt-3 grid gap-1.5">
                {[80, 64, 72, 50].map((w, i) => (
                  <div key={i} className="flex items-center justify-between gap-4">
                    <span className="h-2 rounded-full bg-[#E5E5EA]" style={{ width: `${w}%` }} />
                    <span className="h-2 w-10 rounded-full bg-[#D1D1D6]" />
                  </div>
                ))}
              </div>
              <p className="mt-4 inline-block rounded-full bg-[#F2F2F7] px-3 py-1 text-[12px] font-semibold">PDF</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
