const QUESTIONS = [
  {
    q: "Is it really free?",
    a: "Yes. Groups, splitting, settling up and your own spending are free, with no cap on how many bills you add. If we ever add paid extras, we'll publish the prices first.",
  },
  {
    q: "How does PayaGo make money, then?",
    a: "Not from your data: we don't sell it. In future we may add optional paid extras, and we'll publish prices before they open. Splitting bills stays free.",
  },
  {
    q: "Do my friends need to download the app?",
    a: "No. Share the group link on WhatsApp and they can join in their browser. The iPhone and Android apps are there if they want them.",
  },
  {
    q: "Does PayaGo hold or move my money?",
    a: "No. PayaGo works out who owes whom. You pay each other the way you already do, by UPI, bank transfer or cash, and mark it paid.",
  },
  {
    q: "Does it work in my country?",
    a: "Yes. PayaGo works anywhere, in 10 currencies: US, Canadian, Australian and Singapore dollars, euros, pounds, rupees, dirhams, riyals and yen. Type in plain English, or Hinglish if you like.",
  },
  {
    q: "I already use another split app. Can I switch?",
    a: "Yes. Start a new group for your next trip or month's bills, and settle the old balances where they are. It takes about a minute to set up.",
  },
  {
    q: "Who's behind PayaGo?",
    a: "PayaGo Ltd, a company registered in England and Wales (16971574). Your data is protected under UK GDPR.",
  },
]

export function HomeFaq() {
  return (
    <section id="faq" className="bg-[#F5F5F7] px-6 py-28 lg:py-40">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-display text-[clamp(2.4rem,5.5vw,4.5rem)] font-semibold leading-[1] tracking-[-0.04em] text-black">
          Questions people ask first.
        </h2>
        <div className="mt-14 divide-y divide-black/10 border-y border-black/10">
          {QUESTIONS.map(({ q, a }) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-[20px] font-semibold tracking-[-0.015em] text-black [&::-webkit-details-marker]:hidden">
                {q}
                <span aria-hidden="true" className="text-[26px] font-light text-[#0B766F] transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 max-w-[40rem] text-[17px] leading-[1.6] text-[#6E6E73]">{a}</p>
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
