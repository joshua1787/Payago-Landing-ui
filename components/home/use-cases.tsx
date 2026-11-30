"use client"

import { useLocalMoney } from "@/lib/use-local-money"

/** The three ways people use PayaGo, each shown with a small, real-looking piece of the app. */
export function UseCases() {
  const money = useLocalMoney()
  const india = money.symbol === "₹"
  const f = (v: number) => `${money.symbol}${v.toLocaleString(money.numberLocale)}`

  const row = "flex items-center justify-between py-2.5 text-[15px]"
  return (
    <section id="uses" data-nav="light" className="bg-[#FBFBFD] px-4 py-28 sm:px-6 lg:py-40">
      <div className="mx-auto max-w-6xl">
        <h2 className="mx-auto max-w-3xl text-center font-display text-[clamp(2.6rem,6.5vw,5.5rem)] font-semibold leading-[1] tracking-[-0.04em] text-black">
          Made for every way you share.
        </h2>
        <p className="mx-auto mt-6 max-w-[34rem] text-center text-[clamp(1.1rem,1.8vw,1.35rem)] leading-[1.45] text-[#6E6E73]">
          A weekend away, a flat full of bachelors, or just keeping an eye on your own money. One app for all of it.
        </p>

        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {/* Trips */}
          <article className="flex flex-col rounded-[30px] bg-[#FFF1E6] p-8 sm:p-9">
            <h3 className="font-display text-[clamp(1.7rem,2.6vw,2.2rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-black">Trips and nights out.</h3>
            <p className="mt-3 text-[17px] leading-[1.5] text-[#5C4A3D]">Hotels, cabs, dinners. Everyone adds as they pay, and the trip settles in a few payments at the end.</p>
            <div className="mt-auto pt-10">
              <div className="rounded-[22px] bg-white p-5 shadow-[0_30px_60px_-35px_rgba(150,80,20,0.45)]">
                <p className="font-display text-[17px] font-semibold text-black">{india ? "Goa trip" : "Barcelona weekend"}</p>
                <p className="text-[13px] text-[#8E8E93]">6 friends, 23 bills</p>
                <div className="mt-3 divide-y divide-black/[0.06]">
                  <p className={row}><span>Villa, 3 nights</span><span className="font-semibold tabular-nums">{f(india ? 36000 : 540)}</span></p>
                  <p className={row}><span>Airport cab</span><span className="font-semibold tabular-nums">{f(india ? 2400 : 48)}</span></p>
                  <p className={row}><span>Beach shack dinner</span><span className="font-semibold tabular-nums">{f(india ? 5600 : 96)}</span></p>
                </div>
                <p className="mt-3 rounded-full bg-[#E9F8EE] px-3 py-1.5 text-center text-[13px] font-semibold text-[#14804A]">Settles in 3 payments</p>
              </div>
            </div>
          </article>

          {/* Flats and rooms */}
          <article className="flex flex-col rounded-[30px] bg-[#EEF3FF] p-8 sm:p-9">
            <h3 className="font-display text-[clamp(1.7rem,2.6vw,2.2rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-black">Flats and bachelor rooms.</h3>
            <p className="mt-3 text-[17px] leading-[1.5] text-[#3F4A63]">
              {india ? "Rent, current bill, Wi-Fi, maid, gas and milk." : "Rent, energy, broadband and the weekly shop."} Add bills as they come, split by room size if you like, and settle once a month.
            </p>
            <div className="mt-auto pt-10">
              <div className="rounded-[22px] bg-white p-5 shadow-[0_30px_60px_-35px_rgba(30,60,160,0.45)]">
                <p className="font-display text-[17px] font-semibold text-black">Flat 3B, this month</p>
                <p className="text-[13px] text-[#8E8E93]">4 flatmates</p>
                <div className="mt-3 divide-y divide-black/[0.06]">
                  <p className={row}><span>{india ? "Karthik owes you" : "Sara owes you"}</span><span className="font-semibold tabular-nums text-[#14804A]">{f(india ? 8750 : 600)}</span></p>
                  <p className={row}><span>{india ? "Rahul owes you" : "Leo owes you"}</span><span className="font-semibold tabular-nums text-[#14804A]">{f(india ? 4200 : 310)}</span></p>
                  <p className={row}><span>{india ? "You owe Arun" : "You owe Tom"}</span><span className="font-semibold tabular-nums text-[#D93B3B]">{f(india ? 1200 : 40)}</span></p>
                </div>
                <p className="mt-3 rounded-full bg-[#E8F5F3] px-3 py-1.5 text-center text-[13px] font-semibold text-[#08524D]">Ask for me sends the reminders</p>
              </div>
            </div>
          </article>

          {/* Just you */}
          <article className="flex flex-col rounded-[30px] bg-black p-8 text-white sm:p-9">
            <h3 className="font-display text-[clamp(1.7rem,2.6vw,2.2rem)] font-semibold leading-[1.05] tracking-[-0.03em]">Just you.</h3>
            <p className="mt-3 text-[17px] leading-[1.5] text-[#A1A1A6]">Track your own spending in seconds a day. See what&apos;s left for today and where the month went.</p>
            <div className="mt-auto pt-10">
              <div className="rounded-[22px] bg-[#1C1C1E] p-5 ring-1 ring-white/[0.06]">
                <p className="text-[13px] text-[#A1A1A6]">Left for today</p>
                <p className="font-display text-[44px] font-semibold leading-none tracking-[-0.03em] tabular-nums">{money.leftToday}</p>
                <div className="mt-5 grid gap-2.5 text-[14px]">
                  {[
                    ["Food", 62, "#FF9F0A"],
                    ["Travel", 34, "#0A84FF"],
                    ["Shopping", 21, "#BF5AF2"],
                  ].map(([label, w, c]) => (
                    <div key={label as string}>
                      <p className="flex justify-between text-[#D2D2D7]"><span>{label}</span></p>
                      <div className="mt-1 h-2 rounded-full bg-white/10">
                        <div className="h-2 rounded-full" style={{ width: `${w}%`, background: c as string }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
