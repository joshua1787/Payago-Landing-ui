const QUESTIONS = [
  {
    q: "Is it really free?",
    a: "Yes. Groups, splitting, settling up and your own spending are free, with no cap on how many bills you add. We'll only ever charge for things that aren't open yet, like cards, and we'll publish those prices first.",
  },
  {
    q: "How does PayaGo make money, then?",
    a: "Not from your data: we don't sell it. Later, cards, PayaGo Business and booking whole trips are how we plan to earn. Splitting bills stays free.",
  },
  {
    q: "Do my friends need to download the app?",
    a: "No. Share the group link on WhatsApp and they can join in their browser. The iPhone and Android apps are there if they want them.",
  },
  {
    q: "Does PayaGo hold or move my money?",
    a: "No. PayaGo works out who owes whom. You pay each other the way you already do, by UPI or bank, and mark it paid.",
  },
  {
    q: "I already use another split app. Can I switch?",
    a: "Yes. Start a new group for your next trip or month's bills, and settle the old balances where they are. It takes about a minute to set up.",
  },
  {
    q: "Who's behind PayaGo?",
    a: "PayaGo Ltd, a company registered in England and Wales (16971574), building for groups in the UK and India.",
  },
]

export function HomeFaq() {
  return (
    <section className="bg-[#F4F6FB] px-6 py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <h2 className="font-display text-[clamp(2.1rem,4.4vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#0F172A]">
          Questions people ask first.
        </h2>
        <div className="divide-y divide-[#0F172A]/10 border-y border-[#0F172A]/10">
          {QUESTIONS.map(({ q, a }) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-[19px] font-semibold tracking-[-0.01em] text-[#0F172A] [&::-webkit-details-marker]:hidden">
                {q}
                <span aria-hidden="true" className="text-[22px] text-[#6D4AE8] transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 max-w-[40rem] text-[16px] leading-[1.6] text-[#475569]">{a}</p>
            </details>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: QUESTIONS.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
          }),
        }}
      />
    </section>
  )
}
