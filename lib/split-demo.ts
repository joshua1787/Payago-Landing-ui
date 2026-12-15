// A tiny stand-in for the app's chat: "Dinner 48 with Asha Meera Rohan" becomes a split card.
// Money is whole pence/paise, so the shares always add up to the bill exactly.

export type SplitCard = { label: string; totalMinor: number; shares: { name: string; minor: number }[] } | { error: string }

const STOP = new Set(["with", "and", "for", "to", "split", "between", "among", "me", "you", "my", "the", "a"])

export function parseSplit(input: string): SplitCard {
  const text = input.trim()
  const m = text.match(/(\d+(?:[.,]\d{1,2})?)/)
  if (!m) return { error: "Add an amount, like “Dinner 48 with Asha Meera”." }
  const amount = Number(m[1].replace(",", "."))
  if (!(amount > 0) || amount > 1_000_000) return { error: "That amount doesn't look right." }
  const totalMinor = Math.round(amount * 100)

  const before = text.slice(0, m.index).replace(/[^\p{L}\p{N}\s]/gu, " ").trim()
  const after = text.slice((m.index ?? 0) + m[0].length)
  const words = after.replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter(Boolean)
  const names: string[] = []
  for (const w of words) {
    if (STOP.has(w.toLowerCase())) continue
    if (/^\d/.test(w)) continue
    const n = w[0].toUpperCase() + w.slice(1).toLowerCase()
    if (!names.includes(n) && names.length < 7) names.push(n)
  }
  if (!names.length) return { error: "Say who it's with, like “… with Asha Meera”." }

  const people = ["You", ...names]
  const base = Math.floor(totalMinor / people.length)
  let extra = totalMinor - base * people.length
  const shares = people.map((name) => {
    const minor = base + (extra > 0 ? 1 : 0)
    if (extra > 0) extra -= 1
    return { name, minor }
  })
  const label = before ? before[0].toUpperCase() + before.slice(1) : "Bill"
  return { label, totalMinor, shares }
}

export function money(minor: number, symbol: string): string {
  const whole = minor % 100 === 0
  return `${symbol}${(minor / 100).toLocaleString("en-GB", { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 })}`
}
