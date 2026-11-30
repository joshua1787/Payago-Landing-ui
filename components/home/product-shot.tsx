"use client"

import { useLocalMoney } from "@/lib/use-local-money"
import { IPhone } from "@/components/home/iphone"

const APP_URL = "https://app.payago.in"

/** The real app, three screens, the chat in front. */
export function ProductShot() {
  const money = useLocalMoney()
  const suffix = money.symbol === "₹" ? "" : "-uk"
  return (
    <section data-nav="light" className="overflow-hidden bg-[#FBFBFD] pt-28 lg:pt-40">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h2 className="font-display text-[clamp(2.6rem,6.5vw,5.5rem)] font-semibold leading-[1] tracking-[-0.04em] text-black">This is the real app.</h2>
        <p className="mx-auto mt-6 max-w-[32rem] text-[clamp(1.1rem,1.8vw,1.35rem)] leading-[1.45] text-[#6E6E73]">
          Real screens from Flat 3B, the example group inside PayaGo. Open it and look around, with no sign-up.
        </p>
        <a href={APP_URL} className="mt-8 inline-block rounded-full bg-black px-7 py-3.5 font-display text-[17px] font-semibold text-white hover:bg-[#1d1d1f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AE8]">
          See an example group
        </a>
      </div>
      <div className="relative mx-auto mt-16 flex max-w-6xl items-end justify-center px-6">
        <IPhone src={`/app-screens/settle${suffix}.webp`} alt="Settle up: who owes whom, in the fewest payments." className="relative z-0 -mr-[6%] hidden w-[27%] translate-y-[12%] rotate-[-6deg] sm:block" />
        <IPhone src={`/app-screens/chat${suffix}.webp`} alt="A group chat where typed bills become cards showing each person's share." className="relative z-10 w-[64%] max-w-[22rem] sm:w-[33%]" />
        <IPhone src={`/app-screens/spending${suffix}.webp`} alt="Your month at a glance: where the money went." className="relative z-0 -ml-[6%] hidden w-[27%] translate-y-[12%] rotate-[6deg] sm:block" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-[#FBFBFD] to-transparent" />
      </div>
    </section>
  )
}
