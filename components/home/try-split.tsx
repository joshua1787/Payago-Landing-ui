"use client"

import { useId, useState } from "react"

import { money, parseSplit } from "@/lib/split-demo"

/** Type a bill the way you would in the group chat and see it split. Runs in the page; nothing is sent anywhere. */
export function TrySplit({ symbol, example, chips }: { symbol: string; example: string; chips: string[] }) {
  const [text, setText] = useState(example)
  const id = useId()
  const card = parseSplit(text)
  return (
    <div className="mt-8 max-w-[32rem] rounded-2xl border border-white/15 bg-white/[0.04] p-5">
      <label htmlFor={id} className="text-[14px] text-white/75">
        Try it: type a bill the way you would in the chat
      </label>
      <input
        id={id}
        value={text}
        onChange={(e) => setText(e.target.value)}
        spellCheck={false}
        autoComplete="off"
        className="mt-2 w-full rounded-xl border border-white/20 bg-[#0C1311] px-4 py-3 text-[17px] text-white placeholder:text-white/40 focus:border-[#6FE3D4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6FE3D4]"
        placeholder={example}
      />
      <div className="mt-3 flex flex-wrap gap-2">
        {chips.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setText(c)}
            className="rounded-full border border-white/20 px-3 py-1.5 text-[13px] text-white/80 transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6FE3D4]"
          >
            {c}
          </button>
        ))}
      </div>
      <div aria-live="polite" data-testid="split-result" className="mt-5 min-h-[9.5rem]">
        {"error" in card ? (
          <p className="text-[15px] text-white/70">{card.error}</p>
        ) : (
          <div key={text} className="pg-card-in rounded-xl bg-[#1d2b27] p-4">
            <p className="flex items-baseline justify-between gap-3">
              <span className="font-display text-[19px] font-semibold tracking-[-0.02em]">{card.label}</span>
              <span className="font-display text-[26px] font-semibold tabular-nums text-[#6FE3D4]">{money(card.totalMinor, symbol)}</span>
            </p>
            <p className="mt-0.5 text-[13px] text-white/65">You paid · split {card.shares.length} ways</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1.5 text-[15px] sm:grid-cols-3">
              {card.shares.map((s) => (
                <li key={s.name} className="flex justify-between gap-2">
                  <span className="text-white/80">{s.name}</span>
                  <span className="tabular-nums">{money(s.minor, symbol)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
