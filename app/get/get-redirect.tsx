"use client"

import { useEffect } from "react"

import { captureEvent } from "@/lib/analytics"
import { APP_STORE_URL, PLAY_URL } from "@/lib/local-money"

const APP_URL = "https://app.payago.in"

/** One link for every device: iPhone goes to the App Store, Android to Google Play, everything else to the web app. */
export function GetRedirect() {
  useEffect(() => {
    const ua = navigator.userAgent
    const ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
    const android = /Android/i.test(ua)
    const target = ios ? APP_STORE_URL : android ? PLAY_URL : APP_URL
    captureEvent("get_app_redirect", { to: ios ? "app_store" : android ? "play" : "web", src: new URLSearchParams(location.search).get("src") ?? "" })
    window.location.replace(target)
  }, [])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#FBFBFD] px-6 text-center">
      <p className="font-display text-[22px] font-semibold text-black">Opening PayaGo…</p>
      <p className="text-[15px] text-[#6E6E73]">
        Not moving? <a className="text-[#6D4AE8] underline" href={APP_STORE_URL}>App Store</a> ·{" "}
        <a className="text-[#6D4AE8] underline" href={PLAY_URL}>Google Play</a> ·{" "}
        <a className="text-[#6D4AE8] underline" href={APP_URL}>Web</a>
      </p>
    </main>
  )
}
