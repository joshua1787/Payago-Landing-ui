"use client"

import { useEffect, useRef, useState } from "react"

// "Your first week, room by room." One cutaway house stays in view while the week scrolls past.
// Each beat lights one room; by the end the whole house is lit. Plain scrolling: nothing is pinned or hijacked.

const BEATS = [
  { when: "Friday, 6pm", title: "You land. A cab is already going your way.", body: "Join a ride someone else is taking, or post yours. The fare is split before anyone gets in." },
  { when: "Saturday", title: "A room with a door that locks.", body: "Rooms and PGs near where you're headed, with the rent, the area and what's included." },
  { when: "Sunday", title: "Dinner for four, and nobody does the maths.", body: "Start a group order, let everyone add theirs, and see exactly who owes what." },
  { when: "Monday", title: "People you'd actually live with.", body: "Say how you live, early or late, tidy or relaxed, and see the people whose days match yours." },
  { when: "By Friday", title: "The street starts to feel known.", body: "What's close to you, and a checklist for your first week, until the house is home." },
]

type RoomProps = { x: number; y: number; lit: number; children: React.ReactNode }

function Room({ x, y, lit, children }: RoomProps) {
  // lit: 0 off, 1 lit earlier, 2 the current room
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="184" height="112" rx="6" fill="#12302c" />
      <rect width="184" height="112" rx="6" fill="#F7D98B" style={{ opacity: lit === 2 ? 0.95 : lit === 1 ? 0.55 : 0, transition: "opacity 0.7s ease-out" }} />
      <g style={{ opacity: lit ? 1 : 0.15, transition: "opacity 0.7s ease-out" }} stroke="#0B766F" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </g>
    </g>
  )
}

export function HouseStory() {
  const [active, setActive] = useState(-1)
  const refs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i))
        }
      },
      { rootMargin: "-42% 0px -42% 0px" },
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const roomState = (beat: number) => (active === beat ? 2 : active > beat ? 1 : 0)
  const home = active >= 4

  return (
    <section id="week" aria-labelledby="week-title" className="bg-[#FAFAF8] px-6 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <h2 id="week-title" className="max-w-[40rem] font-display text-[clamp(2.2rem,4.6vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#0F172A]">
          Your first week, room by room.
        </h2>
        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="sticky top-[72px] z-10 -mx-6 bg-[#FAFAF8]/95 px-6 py-3 backdrop-blur lg:top-28 lg:z-0 lg:mx-0 lg:h-fit lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none">
            <svg viewBox="0 0 600 580" role="img" aria-label="A cutaway house with five rooms that light up one by one as the week goes on." className="mx-auto h-[34vh] w-auto lg:h-auto lg:max-h-[78vh] lg:w-full lg:max-w-[30rem]">
              {/* roof and chimney */}
              <rect x="352" y="40" width="26" height="60" fill="#0a5f59" />
              <path d="M28 150 L240 36 L452 150 Z" fill="#0B766F" />
              {/* body */}
              <rect x="36" y="150" width="408" height="372" rx="8" fill="#0c1f1c" />
              <Room x={48} y={162} lit={roomState(3)}>
                {/* living: sofa, lamp */}
                <rect x="22" y="62" width="104" height="32" rx="10" />
                <path d="M30 62 v-14 q0 -8 8 -8 h80 q8 0 8 8 v14" />
                <path d="M150 94 V40 M138 40 h24" />
              </Room>
              <Room x={248} y={162} lit={roomState(4)}>
                {/* the street from a window: pin and two roofs */}
                <rect x="30" y="20" width="124" height="72" rx="6" />
                <path d="M92 64 m-10 0 a10 10 0 1 1 20 0 c0 10 -10 22 -10 22 s-10 -12 -10 -22 Z" />
                <path d="M30 92 l20 -16 l20 16 M114 92 l20 -16 l20 16" />
              </Room>
              <Room x={48} y={286} lit={roomState(1)}>
                {/* bedroom: bed and pillow */}
                <rect x="20" y="60" width="132" height="32" rx="6" />
                <rect x="28" y="44" width="38" height="16" rx="6" />
                <path d="M20 92 v12 M152 92 v12 M20 44 v48" />
              </Room>
              <Room x={248} y={286} lit={roomState(2)}>
                {/* kitchen: table, pot with steam */}
                <path d="M26 70 h132 M42 70 v34 M142 70 v34" />
                <path d="M80 70 v-16 h26 v16" />
                <path d="M86 44 q-6 -12 0 -20 M100 44 q-6 -12 0 -20" />
              </Room>
              <Room x={48} y={410} lit={roomState(0)}>
                {/* hall: a suitcase with a handle */}
                <rect x="40" y="52" width="52" height="46" rx="6" />
                <path d="M56 52 v-10 h20 v10" />
                <path d="M120 100 V36 M110 36 h20" />
              </Room>
              <Room x={248} y={410} lit={home ? 2 : 0}>
                {/* front door with a key ring */}
                <rect x="62" y="16" width="62" height="96" rx="4" />
                <circle cx="112" cy="66" r="4" fill="#0B766F" />
                <circle cx="150" cy="44" r="12" />
                <path d="M150 56 v20" />
              </Room>
              {/* street, lamp and a car with headlights */}
              <rect x="0" y="522" width="600" height="6" fill="#0B766F" opacity="0.25" />
              <path d="M24 522 V470 q0 -10 10 -10 h14" stroke="#0B766F" strokeWidth="3" fill="none" opacity="0.5" />
              <circle cx="56" cy="460" r="8" fill="#F2B544" style={{ opacity: active >= 0 ? 1 : 0.25, transition: "opacity 0.7s" }} />
              <g style={{ transform: active >= 0 ? "translateX(0)" : "translateX(110px)", opacity: active >= 0 ? 1 : 0, transition: "transform 1.2s cubic-bezier(0.2,0.8,0.2,1), opacity 0.6s" }}>
                <rect x="462" y="494" width="104" height="26" rx="10" fill="#fff" stroke="#0B766F" strokeWidth="3" />
                <rect x="484" y="474" width="56" height="22" rx="8" fill="#fff" stroke="#0B766F" strokeWidth="3" />
                <circle cx="486" cy="516" r="8" fill="#0B766F" />
                <circle cx="544" cy="516" r="8" fill="#0B766F" />
                <circle cx="460" cy="506" r="5" fill="#F2B544" />
              </g>
            </svg>
          </div>
          <ol className="relative">
            {BEATS.map((b, i) => (
              <li
                key={b.when}
                ref={(el) => {
                  refs.current[i] = el
                }}
                data-i={i}
                className={`flex min-h-[44vh] flex-col justify-center py-8 transition-opacity duration-500 motion-reduce:transition-none lg:min-h-[62vh] ${active === i ? "opacity-100" : "opacity-45"}`}
              >
                <p className="text-[15px] font-medium text-[#0B766F]">{b.when}</p>
                <h3 className="mt-2 max-w-[28rem] font-display text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#0F172A]">{b.title}</h3>
                <p className="mt-4 max-w-[28rem] text-[18px] leading-[1.6] text-[#475569]">{b.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
