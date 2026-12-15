"use client"

import { useEffect, useRef, useState } from "react"

// A thin journey line down the left edge of wide screens. Each dot is a chapter of the page and a real link.
// The key tag rides down it as you scroll, and each chapter's dot lights amber once you have passed it.

const CHAPTERS: { label: string; find: () => HTMLElement | null }[] = [
  { label: "Arrive", find: () => document.getElementById("top") },
  { label: "That first evening", find: () => document.getElementById("arrival-title")?.closest("section") ?? null },
  { label: "Your first week", find: () => document.getElementById("week") },
  { label: "The app", find: () => document.getElementById("chapter-app") },
  { label: "Home", find: () => document.getElementById("people-title")?.closest("section") ?? null },
  { label: "Money", find: () => document.getElementById("money") },
  { label: "Safety", find: () => document.getElementById("trust") },
  { label: "Start", find: () => document.getElementById("start") },
]

export function ScrollRail() {
  const [marks, setMarks] = useState<number[]>([])
  const [progress, setProgress] = useState(0)
  const railRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const measure = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (max <= 0) return
      setMarks(CHAPTERS.map((c) => {
        const el = c.find()
        return el ? Math.min(1, Math.max(0, (el.getBoundingClientRect().top + window.scrollY - 120) / max)) : 0
      }))
    }
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0)
    }
    measure()
    onScroll()
    const t = window.setTimeout(measure, 1200)
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", measure)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", measure)
    }
  }, [])

  if (!marks.length) return null
  return (
    <nav aria-label="Chapters of this page" className="pointer-events-none fixed left-5 top-1/2 z-30 hidden h-[56vh] w-8 -translate-y-1/2 xl:block">
      <div ref={railRef} className="relative mx-auto h-full w-px">
        <div className="absolute inset-0 border-l border-dashed border-[#0B766F]/30" />
        <div className="absolute left-0 top-0 w-px bg-[#0B766F]" style={{ height: `${progress * 100}%`, transition: "height 0.15s linear" }} />
        {CHAPTERS.map((c, i) => {
          const passed = progress + 0.001 >= marks[i]
          return (
            <a
              key={c.label}
              href="#"
              aria-label={c.label}
              onClick={(e) => {
                e.preventDefault()
                c.find()?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" })
              }}
              style={{ top: `${marks[i] * 100}%` }}
              className="group pointer-events-auto absolute left-1/2 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B766F]"
            >
              <span className={`block h-2.5 w-2.5 rounded-full border-2 transition-colors duration-300 ${passed ? "border-[#F2B544] bg-[#F2B544]" : "border-[#0B766F]/50 bg-white"}`} />
              <span className="pointer-events-none absolute left-8 whitespace-nowrap rounded-full bg-[#0C1311] px-3 py-1 text-[13px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                {c.label}
              </span>
            </a>
          )
        })}
        <span aria-hidden="true" className="absolute left-1/2 block h-4 w-3 -translate-x-1/2 -translate-y-1/2 rounded-[3px] bg-[#0B766F] shadow-[0_0_0_3px_rgba(242,181,68,0.35)]" style={{ top: `${progress * 100}%` }} />
      </div>
    </nav>
  )
}
