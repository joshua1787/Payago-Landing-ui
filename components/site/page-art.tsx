"use client"

import { KeyTag } from "@/components/home/key-tag"
import { Skyline } from "@/components/home/hero-art"
import { useMarket } from "@/lib/market"

/** The inner pages' hero art: the same drawn city edge and key tag as the home page, in the visitor's market. */
export function PageArt() {
  const [market] = useMarket()
  return (
    <>
      <Skyline market={market.id} className="!h-[8rem] lg:!h-[11rem]" />
      <div aria-hidden="true" className="absolute right-[9%] top-1/2 z-0 hidden -translate-y-[60%] lg:block">
        <KeyTag label="First week" sub="Room 1, your city" className="w-44 rotate-3 xl:w-52" />
      </div>
    </>
  )
}
