"use client"

import type { CSSProperties } from "react"
import Link from "next/link"
import { useEffect, useRef } from "react"

import { APP_STORE_URL, PLAY_URL } from "@/lib/local-money"
import { captureEvent } from "@/lib/analytics"
import { TripsBeta } from "@/components/home/trips-beta"
import { ArrivalScene } from "@/components/home/arrival-scene"
import { PeopleBand, PhotoStory } from "@/components/home/photo-bands"
import { KeyTag } from "@/components/home/key-tag"
import { FloatChips, Skyline } from "@/components/home/hero-art"
import { AppTour } from "@/components/home/app-tour"
import { Proof } from "@/components/home/proof"
import { TrySplit } from "@/components/home/try-split"
import { MoneyArt } from "@/components/home/tour-art"
import { HouseStory } from "@/components/home/house-story"
import { ScrollRail } from "@/components/home/scroll-rail"
import { useInView } from "@/lib/use-in-view"
import { MARKETS, useMarket, type MarketId } from "@/lib/market"

const APP_URL = "https://app.payago.in"

const storeBtn =
  "pg-press inline-flex items-center justify-center rounded-full px-7 py-3.5 font-display text-[16px] font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B766F] focus-visible:ring-offset-2"

function StoreButtons({ where = "home", center = false }: { where?: string; center?: boolean }) {
  return (
    <div className={`flex flex-col gap-4 ${center ? "items-center" : ""}`}>
      <div className={`flex flex-wrap gap-3 ${center ? "justify-center" : ""}`}>
        <a href={APP_STORE_URL} onClick={() => captureEvent("store_click", { store: "app_store", where })} className={`${storeBtn} bg-[#0B766F] text-white`}>
          Get it on the App Store
        </a>
        <a href={PLAY_URL} onClick={() => captureEvent("store_click", { store: "google_play", where })} className={`${storeBtn} bg-[#0B766F] text-white`}>
          Get it on Google Play
        </a>
      </div>
      <a
        href={APP_URL}
        onClick={() => captureEvent("store_click", { store: "web_app", where })}
        className="w-fit py-2 text-[15px] font-medium text-[#0B766F] underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B766F]"
      >
        Or open PayaGo in your browser
      </a>
    </div>
  )
}

/** A real screen from the app inside a simple frame. The screens are the proof. */
function Phone({ file, alt, className = "", eager = false, dir = "newcomer" }: { file: string; alt: string; className?: string; eager?: boolean; dir?: string }) {
  return (
    <div className={`rounded-[2.6rem] bg-[#0C1311] p-[0.5rem] shadow-[0_50px_80px_-45px_rgba(12,19,17,0.55)] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, images are served as they are */}
      <img
        src={`/app-screens/${dir}/${file}.webp`}
        alt={alt}
        width={780}
        height={1668}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        {...(eager ? { fetchPriority: "high" as const } : {})}
        className="block w-full rounded-[2.15rem] bg-white"
      />
    </div>
  )
}

/** The 28-second walkthrough, silent and looping. Still for anyone who asked their device for less motion. */
function WalkthroughPhone({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause()
      video.removeAttribute("autoplay")
    }
  }, [])
  return (
    <div className={`rounded-[2.6rem] bg-[#0C1311] p-[0.5rem] shadow-[0_50px_80px_-45px_rgba(12,19,17,0.55)] ${className}`}>
      <video
        ref={ref}
        className="block aspect-[540/1170] w-full rounded-[2.15rem] bg-white object-cover"
        src="/video/payago-walkthrough.mp4"
        poster="/video/payago-walkthrough-poster.webp"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="A 28 second walkthrough: finding a room, sharing a cab, ordering together and splitting the bill."
      />
    </div>
  )
}

const TRUST: { title: string; body: string; link?: { href: string; text: string } }[] = [
  { title: "Photo-checked people", body: "A selfie check before you get a verified badge, with a person reviewing anything unclear." },
  {
    title: "A UK company",
    body: "PayaGo Ltd, England and Wales, number 16971574. Protected by UK GDPR.",
    link: { href: "https://find-and-update.company-information.service.gov.uk/company/16971574", text: "Companies House" },
  },
  { title: "Never sold", body: "We don't sell your data.", link: { href: "/privacy/", text: "Privacy policy" } },
  { title: "AI reads, PayaGo counts", body: "Every total is worked out by the app, never guessed by AI." },
  { title: "Bank messages aren't kept", body: "Only the amount, place and date are kept, and the message is discarded." },
  { title: "You have the last word", body: "Nothing joins your spending until you've said what it was." },
]

function MarketPicker({ current, onPick }: { current: MarketId; onPick: (id: MarketId) => void }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-2 text-[14px] text-[#475569]" role="group" aria-label="Where are you moving?">
      <span>Where are you moving?</span>
      {(Object.keys(MARKETS) as MarketId[]).map((id) => (
        <button
          key={id}
          type="button"
          aria-pressed={current === id}
          onClick={() => onPick(id)}
          className={`rounded-full border px-3.5 py-1.5 font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B766F] ${
            current === id ? "border-[#0B766F] bg-[#0B766F] text-white" : "border-[#0F172A]/20 text-[#0F172A] hover:bg-[#EAF5F3]"
          }`}
        >
          {MARKETS[id].label}
        </button>
      ))}
    </div>
  )
}

/** The last screen: a light comes on behind the key tag as you arrive, and the tag swings once. */
function ClosingSection({ closing }: { closing: string }) {
  const [ref, seen] = useInView<HTMLElement>(0.4)
  return (
    <section id="start" ref={ref} className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#EAF5F3_0%,#F6F8F5_60%,#FAFAF8_100%)] px-6 py-24 text-center lg:py-36">
      <div
        aria-hidden="true"
        style={{ opacity: seen ? 1 : 0 }}
        className="absolute left-1/2 top-24 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[radial-gradient(closest-side,rgba(242,181,68,0.34),rgba(242,181,68,0))] transition-opacity duration-[1600ms] ease-out motion-reduce:transition-none"
      />
      <KeyTag label="First week" sub="Room 1, your city" swing={seen} className="mx-auto mb-6 w-24 -rotate-6" />
      <h2 className="mx-auto max-w-3xl font-display text-[clamp(2.4rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-[#0F172A]">
        {closing}
      </h2>
      <div className="mt-10 flex justify-center">
        <StoreButtons where="closing" center />
      </div>
    </section>
  )
}

export function NewcomerHome() {
  const [market, pickMarket] = useMarket()
  const place = market.housing

  return (
    <>
      <ScrollRail />
      <section id="top" className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#EAF5F3_0%,#F6F8F5_60%,#FAFAF8_100%)] px-6 pb-36 pt-32 lg:pb-52 lg:pt-40">
        <Skyline market={market.id} />
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <h1 className="pg-rise font-display text-[clamp(3rem,7vw,5.75rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-[#0F172A]">
              New in town?
              <br />
              Start here.
            </h1>
            <p style={{ "--d": "120ms" } as CSSProperties} className="pg-rise mt-7 max-w-[32rem] text-[19px] leading-[1.55] text-[#475569] sm:text-[21px]">
              PayaGo is the free app for your first weeks somewhere new. Find {place}, share a cab, join plans, order together and split the bills.
            </p>
            <div style={{ "--d": "240ms" } as CSSProperties} className="pg-rise mt-9">
              <StoreButtons where="hero" />
            </div>
            <p style={{ "--d": "340ms" } as CSSProperties} className="pg-rise mt-5 text-[14px] leading-[1.5] text-[#475569]">{market.free}</p>
            <MarketPicker current={market.id} onPick={pickMarket} />
          </div>

          <div className="pg-phone-in relative mx-auto flex w-full max-w-[26rem] justify-center lg:max-w-none">
            <FloatChips chips={market.chips} />
            <KeyTag label="First week" sub="Room 1, your city" className="absolute -top-14 -right-6 z-20 hidden w-[6.5rem] lg:block xl:-right-16 xl:w-[7.5rem] 2xl:-right-24" />
            <WalkthroughPhone className="relative z-10 w-[58%] max-w-[17rem] lg:w-[50%]" />
            <Phone eager dir={market.screens} file="rooms" alt="The Rooms screen." className="-ml-[12%] mt-14 w-[52%] max-w-[15.5rem] lg:w-[46%]" />
          </div>
        </div>
      </section>

      {market.id === "in" ? <ArrivalScene market={market.id} story={market.story} /> : <PhotoStory story={market.story} />}

      <HouseStory />

      <div id="chapter-app">
        <h2 className="sr-only">This is the real app.</h2>
        <AppTour caption={market.example} screens={market.screens} copy={{ rooms: market.roomsBody, cabs: market.cabsBody, area: market.areaBody }} />
      </div>

      <PeopleBand drawn={market.id === "in"} />

      <section id="money" className="bg-[#0C1311] px-6 py-24 text-white lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <h2 className="font-display text-[clamp(2.2rem,4.6vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.035em]">Then split it fairly.</h2>
            <p className="mt-5 max-w-[32rem] text-[18px] leading-[1.6] text-white/75">
              {market.moneyBody}
            </p>
            <ul className="mt-7 grid max-w-[32rem] gap-3 text-[16px] leading-[1.5] text-white/85">
              <li>Split equally, by shares or in exact amounts.</li>
              <li>Scan the receipt instead of typing it out.</li>
              <li>A reminder that comes from PayaGo, not from you.</li>
            </ul>
            <TrySplit
              symbol={market.id === "in" ? "₹" : "£"}
              example={market.id === "in" ? "Dinner 640 with Asha Meera Rohan" : "Dinner 48 with Asha Meera Rohan"}
              chips={market.id === "in" ? ["Cab 420 with Asha", "Rent 24000 with Meera Rohan", "Groceries 1250.50 with Asha Meera"] : ["Cab 18 with Asha", "Rent 2400 with Meera Rohan", "Groceries 32.50 with Asha Meera"]}
            />
            <div className="mt-9">
              <Link href="/how-it-works/" className={`${storeBtn} border border-white/30 text-white`}>
                See how it works
              </Link>
            </div>
          </div>
          <div className="relative isolate order-1 flex items-start justify-center gap-5 lg:order-2">
            <MoneyArt />
            {market.id === "in" ? (
              <Phone dir="india" file="order" alt="A group order in rupees: each person's share and who has paid." className="w-[60%] max-w-[17rem] !bg-[#1d2b27]" />
            ) : (
              <>
                <Phone file="settle" alt="The Settle up screen: who owes whom, in the fewest payments." className="w-[52%] max-w-[15rem] !bg-[#1d2b27]" />
                <Phone file="chat" alt="A group chat where expenses appear as cards." className="mt-12 w-[52%] max-w-[15rem] !bg-[#1d2b27]" />
              </>
            )}
          </div>
        </div>
      </section>

      <section id="trust" className="bg-[#FAFAF8] px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-[40rem] font-display text-[clamp(2.1rem,4.4vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#0F172A]">
            You&apos;re sharing a home. Here&apos;s how we look after you.
          </h2>
          <dl className="mt-14 border-b border-[#0F172A]/15">
            {TRUST.map(({ title, body, link }) => (
              <div key={title} className="grid gap-2 border-t border-[#0F172A]/15 py-7 md:grid-cols-[18rem_1fr] md:gap-12">
                <dt className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[#0F172A]">{title}</dt>
                <dd className="max-w-[40rem] text-[17px] leading-[1.6] text-[#475569]">
                  {body}
                  {link && (
                    <>
                      {" "}
                      <Link href={link.href} className="font-medium text-[#0B766F] underline underline-offset-4">
                        {link.text}
                      </Link>
                    </>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Proof />

      <TripsBeta />

      <ClosingSection closing={market.closing} />
    </>
  )
}
