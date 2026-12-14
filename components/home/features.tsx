import { Bell, FileText, Globe2, LogIn, Moon, ShieldCheck, Smartphone, Trash2 } from "lucide-react"

const BASICS = [
  { icon: Globe2, title: "Any currency", body: "10 of them, including dollars, euros, pounds, rupees and dirhams." },
  { icon: Bell, title: "Notifications that matter", body: "New bills, changes, payments and confirmations, as they happen." },
  { icon: FileText, title: "PDF statements", body: "A clean statement in the same money format as the app." },
  { icon: Moon, title: "Dark mode and large text", body: "Tested on every main screen, light and dark." },
  { icon: LogIn, title: "Easy sign-in", body: "Google, Apple or a one-time email code." },
  { icon: ShieldCheck, title: "Your data, protected", body: "UK company, UK GDPR. We don't sell your data." },
  { icon: Trash2, title: "Leave any time", body: "Delete your account and your private data goes with it." },
  { icon: Smartphone, title: "Web, iPhone and Android", body: "Start in your browser and carry on in the app." },
]

export function Features() {
  return (
    <section id="features" data-nav="light" className="bg-white px-6 py-28 lg:py-36">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-3xl font-display text-[clamp(2.4rem,5.5vw,4.5rem)] font-semibold leading-[1] tracking-[-0.04em] text-black">And all the basics, done properly.</h2>
        <ul className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {BASICS.map(({ icon: Icon, title, body }) => (
            <li key={title}>
              <Icon aria-hidden="true" className="h-6 w-6 text-[#0B766F]" />
              <p className="mt-4 font-display text-[19px] font-semibold text-black">{title}</p>
              <p className="mt-1.5 text-[15px] leading-[1.5] text-[#6E6E73]">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
