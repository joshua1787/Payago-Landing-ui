const STEPS = [
  { n: "1", title: "Make a group", body: "A trip, a flat or a night out. Share one link on WhatsApp and friends join from their browser, no app needed." },
  { n: "2", title: "Type the bill", body: "\"Dinner 2400\" or \"£84 for the taxi\". It becomes a card the whole group can see." },
  { n: "3", title: "Settle in fewest payments", body: "PayaGo untangles who owes whom, and Ask for me sends the reminder so you don't have to." },
]

export function HowSteps() {
  return (
    <section id="how" className="bg-[#F4F6FB] px-6 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-[40rem] font-display text-[clamp(2.1rem,4.4vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#0F172A]">
          Sorted in three steps.
        </h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3">
          {STEPS.map((step) => (
            <li key={step.n}>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] font-display text-[18px] font-semibold text-white">
                {step.n}
              </span>
              <h3 className="mt-5 font-display text-[21px] font-semibold tracking-[-0.015em] text-[#0F172A]">{step.title}</h3>
              <p className="mt-2 max-w-[22rem] text-[16px] leading-[1.6] text-[#475569]">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
