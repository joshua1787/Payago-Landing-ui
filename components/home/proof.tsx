import { PROOF } from "@/lib/proof"

/** Real quotes, a real count and a founder note. Renders nothing until lib/proof.ts holds real content. */
export function Proof() {
  const { quotes, users, founder } = PROOF
  if (!quotes.length && !users && !founder) return null
  return (
    <section aria-labelledby="proof-title" className="bg-[#EAF5F3] px-6 py-20 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 id="proof-title" className="font-display text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-[#0F172A]">
          {quotes.length > 0 || users ? "From people who use it." : "Who is behind PayaGo."}
        </h2>
        {users && (
          <p className="mt-5 text-[19px] leading-[1.5] text-[#334155]">
            <span className="font-semibold tabular-nums text-[#0F172A]">{users.count.toLocaleString("en-GB")}</span> people use PayaGo. Counted on {users.asOf}.
          </p>
        )}
        {quotes.length > 0 && (
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {quotes.map((q) => (
              <figure key={q.name + q.text.slice(0, 12)}>
                <blockquote className="font-display text-[22px] font-medium leading-[1.3] tracking-[-0.02em] text-[#0F172A]">&ldquo;{q.text}&rdquo;</blockquote>
                <figcaption className="mt-4 text-[15px] text-[#475569]">
                  {q.name}, {q.city}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
        {founder && (
          <div className="mt-14 flex flex-col gap-6 border-t border-[#0F172A]/15 pt-10 sm:flex-row">
            {founder.photo && (
              // eslint-disable-next-line @next/next/no-img-element -- static export
              <img src={founder.photo} alt={`${founder.name}, ${founder.role}`} width={160} height={160} loading="lazy" className="h-40 w-40 rounded-2xl object-cover" />
            )}
            <div>
              <p className="max-w-[34rem] text-[19px] leading-[1.6] text-[#334155]">{founder.note}</p>
              <p className="mt-4 text-[15px] font-medium text-[#0F172A]">
                {founder.name}, {founder.role}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
