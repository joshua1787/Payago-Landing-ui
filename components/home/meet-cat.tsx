"use client"

import { useState } from "react"

const CATS = {
  Biscuit: { src: "/cat/biscuit.png", line: "Biscuit heard “dinner 2400” and is already licking his lips." },
  Mochi: { src: "/cat/mochi.png", line: "Mochi spotted the third food bill this week and thought you'd like to know." },
} as const

/** The cat: personality, voice, tour, widgets, milestones. */
export function MeetCat() {
  const [cat, setCat] = useState<keyof typeof CATS>("Biscuit")
  return (
    <section id="cat" data-nav="light" className="overflow-hidden bg-[linear-gradient(180deg,#FBFBFD_0%,#FFF4E8_100%)] px-6 py-28 lg:py-40">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div className="relative mx-auto w-full max-w-[26rem]">
          {/* eslint-disable-next-line @next/next/no-img-element -- static art from the app */}
          <img src={CATS[cat].src} alt={`${cat}, the PayaGo cat`} width={520} height={480} className="w-full drop-shadow-[0_40px_40px_rgba(120,70,20,0.18)]" />
          <p className="absolute -bottom-2 left-1/2 w-[90%] -translate-x-1/2 rounded-[18px] bg-white px-5 py-3 text-center text-[15px] text-black shadow-[0_20px_40px_-20px_rgba(0,0,0,0.3)]" aria-live="polite">
            {CATS[cat].line}
          </p>
        </div>
        <div>
          <h2 className="font-display text-[clamp(2.6rem,6.5vw,5rem)] font-semibold leading-[1] tracking-[-0.04em] text-black">Meet your money cat.</h2>
          <p className="mt-6 max-w-[32rem] text-[clamp(1.1rem,1.8vw,1.3rem)] leading-[1.5] text-[#6E6E73]">
            Pick Biscuit or Mochi. Your cat reacts to what you add, celebrates when the group is all square, and makes money a little less awkward.
          </p>
          <div role="radiogroup" aria-label="Choose a cat" className="mt-6 inline-flex rounded-full bg-white p-1 shadow-sm ring-1 ring-black/[0.06]">
            {(Object.keys(CATS) as (keyof typeof CATS)[]).map((c) => (
              <button key={c} type="button" role="radio" aria-checked={cat === c} onClick={() => setCat(c)} className={`rounded-full px-5 py-2 text-[15px] font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AE8] ${cat === c ? "bg-black text-white" : "text-black"}`}>
                {c}
              </button>
            ))}
          </div>
          <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {[
              ["Talk to it", "Tap the cat and say the expense. It asks if it missed anything."],
              ["Show me around", "A guided tour of any screen, box by box."],
              ["On your home screen", "Widgets for iPhone and Android, with your balance line."],
              ["Milestones and a gift", "Six steps unlocked as you use PayaGo, with a real gift at the fourth."],
            ].map(([t, d]) => (
              <li key={t} className="border-t border-black/10 pt-4">
                <p className="font-display text-[19px] font-semibold text-black">{t}</p>
                <p className="mt-1 text-[15px] leading-[1.5] text-[#6E6E73]">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
