import { QUOTES } from "@/lib/proof"

/** Shown only when there are at least three real, agreed quotes. */
export function Proof() {
  if (QUOTES.length < 3) return null
  return (
    <section data-nav="light" className="bg-white px-6 py-28 lg:py-36">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-3xl font-display text-[clamp(2.4rem,5.5vw,4.5rem)] font-semibold leading-[1] tracking-[-0.04em] text-black">What groups say.</h2>
        <ul className="mt-14 grid gap-8 md:grid-cols-3">
          {QUOTES.slice(0, 3).map((q) => (
            <li key={q.name}>
              <p className="font-display text-[22px] font-medium leading-[1.35] tracking-[-0.01em] text-black">&ldquo;{q.text}&rdquo;</p>
              <p className="mt-4 text-[15px] text-[#6E6E73]">{q.name}, {q.city}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
