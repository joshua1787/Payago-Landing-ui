"use client"

import { useEffect, useState } from "react"

import { captureEvent } from "@/lib/analytics"

/** On phones, once the opening is behind you, a start button stays in reach. */
export function StickyCta() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => {
      const end = document.documentElement.scrollHeight - window.innerHeight - 400
      setShow(window.scrollY > window.innerHeight * 3.4 && window.scrollY < end)
    }
    on()
    window.addEventListener("scroll", on, { passive: true })
    return () => window.removeEventListener("scroll", on)
  }, [])
  return (
    <div
      className={`fixed inset-x-3 bottom-3 z-40 transition-all duration-300 lg:hidden ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
      aria-hidden={!show}
    >
      <a
        href="/get/?src=sticky"
        tabIndex={show ? 0 : -1}
        onClick={() => captureEvent("sticky_cta_click")}
        className="flex items-center justify-between rounded-full bg-black/85 py-2 pl-5 pr-2 text-white shadow-[0_20px_40px_-16px_rgba(0,0,0,0.6)] backdrop-blur-xl"
      >
        <span className="text-[15px] font-medium">Split your next bill free</span>
        <span className="rounded-full bg-[#6D4AE8] px-5 py-2.5 font-display text-[15px] font-semibold">Get PayaGo</span>
      </a>
    </div>
  )
}
