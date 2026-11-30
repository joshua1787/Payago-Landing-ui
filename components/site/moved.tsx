"use client"

import { useEffect } from "react"

/** A page that has gone: send people to where that topic lives now. */
export function Moved({ to, label }: { to: string; label: string }) {
  useEffect(() => {
    window.location.replace(to)
  }, [to])
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#FBFBFD] px-6 text-center">
      <p className="font-display text-[22px] font-semibold text-black">This page has moved.</p>
      <a href={to} className="text-[16px] font-medium text-[#0B766F] underline underline-offset-4">{label}</a>
    </main>
  )
}
