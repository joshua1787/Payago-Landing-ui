/** Family Map: a calm, serious section. */
export function FamilyMap() {
  return (
    <section data-nav="dark" className="bg-black px-6 py-28 text-white lg:py-40">
      <h1 className="sr-only">Family Map</h1>
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[1] tracking-[-0.04em]">If something happens, your family knows where things are.</h2>
        <p className="mx-auto mt-6 max-w-[36rem] text-[clamp(1.05rem,1.7vw,1.3rem)] leading-[1.5] text-[#A1A1A6]">
          Family Map keeps a private note of your money: which banks, policies and accounts exist. You name one person. If you&apos;re not around for a waiting period you choose, from 7 to 90 days, they can see it. You&apos;re warned first and can cancel any time.
        </p>
        <ul className="mx-auto mt-12 grid max-w-3xl gap-4 text-left sm:grid-cols-3">
          {[
            ["Encrypted", "Locked with strong encryption on our servers."],
            ["One person", "Only the person you name, only after the wait."],
            ["No documents", "A map of where things are, never the documents themselves."],
          ].map(([t, d]) => (
            <li key={t} className="rounded-[22px] bg-[#1C1C1E] p-6 ring-1 ring-white/[0.06]">
              <p className="font-display text-[19px] font-semibold">{t}</p>
              <p className="mt-2 text-[15px] leading-[1.5] text-[#A1A1A6]">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
