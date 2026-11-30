"use client"

import { Check } from "lucide-react"

import { captureEvent } from "@/lib/analytics"
import { APP_STORE_URL, PLAY_URL } from "@/lib/local-money"
import { useLocalMoney } from "@/lib/use-local-money"

const APP_URL = "https://app.payago.in"

/** What PayaGo does today, said in the words people search for. The 3D trips story comes after. */
export function SplitHero() {
  const money = useLocalMoney()
  const uk = money.symbol === "£"
  const screen = uk ? "/app-screens/chat-uk.webp" : "/app-screens/chat.webp"

  const points = [
    "Free, with no cap on how many bills you add",
    uk ? "Settle up and mark it paid in a tap" : "Settle up by UPI in one tap",
    "Pounds and rupees, for groups in the UK and India",
  ]

  return (
    <section id="split" className="relative overflow-hidden bg-[linear-gradient(160deg,#EEFAFE_0%,#F4F1FF_45%,#FFF3E2_100%)] px-6 pb-20 pt-[112px] lg:pb-28 lg:pt-[140px]">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-[#7C5CFF]/40 bg-white/70 px-3 py-1 text-[13px] font-medium text-[#6D4AE8]">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
            Live today on iPhone, Android and the web
          </p>
          <h1 className="mt-5 font-display text-[clamp(2.7rem,6vw,5rem)] font-semibold leading-[1.0] tracking-[-0.04em] text-[#0F172A]">
            Split trip and flat bills with friends.
            <span className="block bg-gradient-to-r from-[#1b2150] via-[#5B34C4] to-[#C47C12] bg-clip-text text-transparent">Free. No limits.</span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-[18px] leading-[1.55] text-[#475569] sm:text-[20px]">
            Type a bill in the group chat the way you&apos;d say it. PayaGo works out who owes whom in the fewest payments, and settling up takes a tap.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={APP_URL}
              onClick={() => captureEvent("hero_start_free_click")}
              className="rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-7 py-4 font-display text-[16px] font-semibold text-white shadow-[0_18px_40px_-18px_rgba(91,52,196,0.7)] transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
            >
              Start free in your browser
            </a>
            <a
              href={APP_STORE_URL}
              onClick={() => captureEvent("hero_app_store_click")}
              className="rounded-full bg-[#0F172A] px-6 py-4 font-display text-[15px] font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
            >
              App Store
            </a>
            <a
              href={PLAY_URL}
              onClick={() => captureEvent("hero_play_click")}
              className="rounded-full bg-[#0F172A] px-6 py-4 font-display text-[15px] font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFF]"
            >
              Google Play
            </a>
          </div>
          <p className="mt-4 text-[14px] text-[#475569]">
            No card. Try the example group first, with no sign-up.
          </p>

          <ul className="mt-9 grid gap-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-[16px] leading-[1.45] text-[#0F172A]">
                <span aria-hidden="true" className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[#7C5CFF]/15 text-[#6D4AE8]">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {point}
              </li>
            ))}
          </ul>

          <a href="#chapter-trips" className="mt-9 inline-flex items-center gap-2 text-[15px] font-medium text-[#475569] underline-offset-4 hover:text-[#0F172A] hover:underline">
            Coming next: AI plans and books the whole trip <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="mx-auto w-full max-w-[19rem] lg:max-w-[21rem]">
          <div className="rotate-[2deg] rounded-[2.8rem] bg-[#1b2150] p-[0.6rem] shadow-[0_60px_90px_-45px_rgba(27,33,80,0.7),0_30px_60px_-40px_rgba(196,124,18,0.5)]">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, images are served as they are */}
            <img
              src={screen}
              alt="A real PayaGo group chat: bills typed as messages become cards showing who owes what."
              width={780}
              height={1688}
              fetchPriority="high"
              className="block w-full rounded-[2.25rem] bg-white"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
