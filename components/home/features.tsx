import { Bell, Globe2, Receipt, Scale, Shuffle, Wallet } from "lucide-react"

const FEATURES = [
  { icon: Shuffle, title: "Fewest payments", body: "Who owes whom, untangled. Six debts can become two payments." },
  { icon: Scale, title: "Split any way", body: "Equally, by shares or in exact amounts, between everyone or just a few." },
  { icon: Receipt, title: "Scan a receipt", body: "Snap the bill and PayaGo reads the total for you to check." },
  { icon: Bell, title: "Ask for me", body: "One tap sends a polite reminder from PayaGo, so you're not the one chasing." },
  { icon: Globe2, title: "Many currencies", body: "Pounds, dollars, euros, rupees and dirhams, for groups wherever they are." },
  { icon: Wallet, title: "Your own spending too", body: "Paste a bank message, say what it was, and see your month at a glance." },
]

export function Features() {
  return (
    <section id="features" className="bg-[#F4F6FB] px-6 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-[40rem] font-display text-[clamp(2.1rem,4.4vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#0F172A]">
          Everything a group needs. All free.
        </h2>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, body }) => (
            <li key={title} className="rounded-[24px] border border-[#E6E8EF] bg-white p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#7C5CFF]/10 text-[#6D4AE8]">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-[19px] font-semibold tracking-[-0.015em] text-[#0F172A]">{title}</h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-[#475569]">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
