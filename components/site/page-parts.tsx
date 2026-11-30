import type { ReactNode } from "react"

import { APP_STORE_URL, PLAY_URL } from "@/lib/local-money"

export const APP_URL = "https://app.payago.in"

// One look for every page, matching the home page: black type on near-white, one teal accent.
export const primaryLink =
  "inline-block rounded-full bg-[#0B766F] px-7 py-3.5 font-display text-[16px] font-semibold text-white transition-colors hover:bg-[#08524D] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B766F]"
export const quietLink =
  "inline-block rounded-full border border-black/15 px-7 py-3.5 font-display text-[16px] font-semibold text-black transition-colors hover:bg-black/[0.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B766F]"

export function Status({ live, children }: { live: boolean; children: ReactNode }) {
  return (
    <p className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[13px] font-medium ${live ? "bg-[#E8F5F3] text-[#0B766F]" : "bg-black/[0.05] text-[#6E6E73]"}`}>
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${live ? "bg-[#0B766F]" : "bg-[#AEAEB2]"}`} />
      {children}
    </p>
  )
}

/** The top of an inner page: a big centred title, one line, and the ways to start. */
export function PageHero({ title, children, actions = true }: { title: string; children?: ReactNode; actions?: boolean }) {
  return (
    <section data-nav="light" className="bg-[#FBFBFD] px-6 pb-20 pt-[120px] text-center lg:pb-28 lg:pt-[160px]">
      <h1 className="pg-rise mx-auto max-w-4xl font-display text-[clamp(2.6rem,7vw,5.6rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-black">{title}</h1>
      {children && <div className="pg-rise mx-auto mt-6 max-w-[36rem] text-[clamp(1.05rem,1.8vw,1.35rem)] leading-[1.45] text-[#6E6E73] [animation-delay:120ms]">{children}</div>}
      {actions && (
        <div className="pg-rise mt-8 flex flex-wrap justify-center gap-3 [animation-delay:220ms]">
          <a href={APP_URL} className={primaryLink}>Start free</a>
          <a href={APP_STORE_URL} className={`${quietLink} hidden sm:inline-block`}>App Store</a>
          <a href={PLAY_URL} className={`${quietLink} hidden sm:inline-block`}>Google Play</a>
        </div>
      )}
    </section>
  )
}

export function Section({ title, status, intro, children, tone = "ink" }: { title: string; status?: { live: boolean; text: string }; intro?: string; children: ReactNode; tone?: "ink" | "deep" }) {
  return (
    <section data-nav="light" className={`${tone === "deep" ? "bg-[#F5F5F7]" : "bg-white"} px-6 py-20 lg:py-28`}>
      <div className="mx-auto max-w-6xl">
        {status && <Status live={status.live}>{status.text}</Status>}
        <h2 className="mt-4 max-w-[44rem] font-display text-[clamp(2.1rem,5vw,3.8rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-black">{title}</h2>
        {intro && <p className="mt-5 max-w-[38rem] text-[18px] leading-[1.55] text-[#6E6E73]">{intro}</p>}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}

/** The end of every inner page, the same black close as the home page. */
// Pages may still pass their own buttons; every page now closes with the same three.
export function Closing({ title }: { title: string; children?: ReactNode }) {
  return (
    <section data-nav="dark" className="bg-black px-6 py-28 text-center text-white lg:py-36">
      <h2 className="mx-auto max-w-3xl font-display text-[clamp(2.4rem,6vw,4.6rem)] font-semibold leading-[1] tracking-[-0.045em]">{title}</h2>
      <p className="mx-auto mt-5 max-w-[30rem] text-[17px] text-[#A1A1A6]">Free on iPhone, Android and the web. No card needed.</p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <a href={APP_URL} className={primaryLink}>Start free</a>
        <a href={APP_STORE_URL} className="inline-block rounded-full border border-white/25 px-7 py-3.5 font-display text-[16px] font-semibold text-white hover:bg-white/10">App Store</a>
        <a href={PLAY_URL} className="inline-block rounded-full border border-white/25 px-7 py-3.5 font-display text-[16px] font-semibold text-white hover:bg-white/10">Google Play</a>
      </div>
    </section>
  )
}

export function ItemGrid({ items, coming = false, cols = 3 }: { items: { title: string; body: string; coming?: boolean }[]; coming?: boolean; cols?: 2 | 3 }) {
  return (
    <div className={`grid gap-4 md:grid-cols-2 ${cols === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
      {items.map((item) => (
        <div key={item.title} className={`rounded-[28px] p-7 ${coming || item.coming ? "bg-[#F5F5F7]" : "bg-white ring-1 ring-black/[0.06]"}`}>
          <h3 className="font-display text-[21px] font-semibold tracking-[-0.02em] text-black">{item.title}</h3>
          <p className="mt-2.5 text-[16px] leading-[1.55] text-[#6E6E73]">{item.body}</p>
        </div>
      ))}
    </div>
  )
}
