"use client"

import { captureEvent } from "@/lib/analytics"
import { APP_STORE_URL, PLAY_URL } from "@/lib/local-money"
import { useLocalMoney } from "@/lib/use-local-money"
import { IPhone } from "@/components/home/iphone"

const APP_URL = "https://app.payago.in"

export function SplitHero() {
  const money = useLocalMoney()
  const suffix = money.symbol === "₹" ? "" : "-uk"
  const india = money.symbol === "₹"

  return (
    <section id="split" data-nav="light" className="relative overflow-hidden bg-[#FBFBFD] pt-[104px] lg:pt-[128px]">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <h1 className="pg-rise font-display text-[clamp(3.2rem,9vw,7.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-black [animation-delay:80ms]">
          Shared bills, sorted.
        </h1>
        <p className="pg-rise mx-auto mt-6 max-w-[36rem] text-[clamp(1.15rem,2vw,1.5rem)] leading-[1.4] text-[#6E6E73] [animation-delay:160ms]">
          Split trip and flat bills with friends. Free, with no limit on how many you add.
        </p>
        <div className="pg-rise mt-8 flex flex-wrap items-center justify-center gap-3 [animation-delay:240ms]">
          <a
            href={APP_URL}
            onClick={() => captureEvent("hero_start_free_click")}
            className="rounded-full bg-[#6D4AE8] px-7 py-3.5 font-display text-[17px] font-semibold text-white transition-colors hover:bg-[#5B34C4] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6D4AE8]"
          >
            Start free in your browser
          </a>
          <a href={APP_STORE_URL} onClick={() => captureEvent("hero_app_store_click")} className="rounded-full border border-black/15 px-6 py-3.5 font-display text-[17px] font-semibold text-black transition-colors hover:bg-black/[0.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AE8]">
            App Store
          </a>
          <a href={PLAY_URL} onClick={() => captureEvent("hero_play_click")} className="rounded-full border border-black/15 px-6 py-3.5 font-display text-[17px] font-semibold text-black transition-colors hover:bg-black/[0.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D4AE8]">
            Google Play
          </a>
        </div>
        <p className="pg-rise mt-5 text-[14px] text-[#6E6E73] [animation-delay:300ms]">
          {india ? "Settle up by UPI in one tap. " : ""}No card. Try the example group with no sign-up.
        </p>
      </div>

      {/* The product shot: three real screens, the chat in front. */}
      <div className="pg-rise-slow relative mx-auto mt-12 flex max-w-6xl items-end justify-center px-6 lg:mt-14 [animation-delay:350ms]">
        <IPhone src={`/app-screens/settle${suffix}.webp`} alt="Settle up: who owes whom, in the fewest payments." className="relative z-0 -mr-[6%] hidden w-[27%] translate-y-[12%] rotate-[-6deg] sm:block" />
        <IPhone src={`/app-screens/chat${suffix}.webp`} alt="A group chat where typed bills become cards showing each person's share." className="relative z-10 w-[64%] max-w-[22rem] sm:w-[33%]" priority />
        <IPhone src={`/app-screens/spending${suffix}.webp`} alt="Your month at a glance: where the money went." className="relative z-0 -ml-[6%] hidden w-[27%] translate-y-[12%] rotate-[6deg] sm:block" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-t from-[#FBFBFD] to-transparent" />
      </div>
    </section>
  )
}
