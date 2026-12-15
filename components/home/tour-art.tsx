// Line drawings that sit behind the tour phone and draw themselves when the step changes.
// Decorative only: the phone and the words carry the meaning.

const S = { fill: "none", stroke: "#0B766F", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const
const A = { fill: "#F2B544", stroke: "none" } as const

function P({ d, i = 0, amber = false }: { d: string; i?: number; amber?: boolean }) {
  return <path d={d} pathLength={1} style={{ "--i": i } as React.CSSProperties} {...(amber ? { ...S, stroke: "#E0A030" } : S)} />
}

function Rooms() {
  return (
    <>
      <P i={0} d="M30 420 V300 L100 250 L170 300 V420 Z" />
      <P i={1} d="M64 420 V350 H100 V420" />
      <P i={2} d="M190 420 V210 L270 150 L350 210 V420 Z" />
      <P i={3} d="M242 420 V330 H298 V420" />
      <P i={4} d="M370 420 V320 L420 285 L470 320 V420 Z" />
      <P i={5} d="M0 420 H520" />
      <rect x="216" y="236" width="24" height="30" rx="3" {...A} className="pg-pop" />
      <rect x="300" y="236" width="24" height="30" rx="3" {...S} />
      <P i={6} d="M120 60 q10 -22 24 -6 M150 40 q12 -20 22 -4" />
    </>
  )
}

function Match() {
  // Two people either side of the phone, joined by a dotted line that has a tick where they agree.
  return (
    <>
      <circle cx="70" cy="190" r="34" pathLength={1} style={{ "--i": 0 } as React.CSSProperties} {...S} />
      <P i={1} d="M16 300 q54 -80 108 0" />
      <circle cx="450" cy="190" r="34" pathLength={1} style={{ "--i": 0 } as React.CSSProperties} {...S} />
      <P i={1} d="M396 300 q54 -80 108 0" />
      <P i={2} d="M110 130 C 170 40, 350 40, 410 130" />
      <circle cx="260" cy="62" r="22" {...A} className="pg-pop" />
      <path d="M250 62 l7 8 l14 -17" pathLength={1} style={{ "--i": 4 } as React.CSSProperties} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="pg-pop" />
      <circle cx="70" cy="380" r="26" pathLength={1} style={{ "--i": 3 } as React.CSSProperties} {...S} opacity="0.6" />
      <circle cx="450" cy="380" r="26" pathLength={1} style={{ "--i": 3 } as React.CSSProperties} {...S} opacity="0.6" />
    </>
  )
}

function Cabs() {
  return (
    <>
      <path d="M60 430 C 60 330, 240 380, 250 280 S 420 190, 440 90" pathLength={1} style={{ "--i": 0 } as React.CSSProperties} {...S} strokeDasharray="1" />
      <circle cx="60" cy="430" r="12" {...A} className="pg-pop" />
      <P i={3} d="M440 90 m-16 0 a16 16 0 1 1 32 0 c0 16 -16 34 -16 34 s-16 -18 -16 -34 Z" />
      <circle cx="440" cy="90" r="5" {...A} className="pg-pop" />
      <g className="pg-pop" style={{ "--i": 4 } as React.CSSProperties}>
        <rect x="205" y="296" width="74" height="30" rx="10" fill="#fff" stroke="#0B766F" strokeWidth="3" />
        <circle cx="224" cy="330" r="7" fill="#0B766F" />
        <circle cx="260" cy="330" r="7" fill="#0B766F" />
        <rect x="222" y="278" width="40" height="22" rx="8" fill="#fff" stroke="#0B766F" strokeWidth="3" />
      </g>
      <g className="pg-pop" style={{ "--i": 5 } as React.CSSProperties}>
        {[0, 1, 2].map((k) => (
          <circle key={k} cx={330 + k * 26} cy="400" r="9" fill="#0B766F" opacity="0.55" />
        ))}
      </g>
    </>
  )
}

function Order() {
  return (
    <>
      <circle cx="260" cy="250" r="64" pathLength={1} style={{ "--i": 0 } as React.CSSProperties} {...S} />
      <P i={1} d="M236 232 q-10 -22 4 -38 M262 232 q-10 -22 4 -38 M288 232 q-10 -22 4 -38" amber />
      {[
        [110, 130], [410, 130], [110, 370], [410, 370],
      ].map(([x, y], k) => (
        <g key={k}>
          <circle cx={x} cy={y} r="48" pathLength={1} style={{ "--i": 1 + k } as React.CSSProperties} {...S} />
          <circle cx={x} cy={y} r="22" pathLength={1} style={{ "--i": 2 + k } as React.CSSProperties} {...S} opacity="0.6" />
        </g>
      ))}
      <circle cx="260" cy="250" r="14" {...A} className="pg-pop" />
    </>
  )
}

function Area() {
  return (
    <>
      <P i={0} d="M0 150 H520 M0 270 H520 M0 390 H520" />
      <P i={1} d="M130 0 V500 M260 0 V500 M390 0 V500" />
      <P i={2} d="M0 460 L520 60" />
      <circle cx="260" cy="270" r="70" pathLength={1} style={{ "--i": 3 } as React.CSSProperties} {...S} opacity="0.7" />
      <circle cx="260" cy="270" r="130" pathLength={1} style={{ "--i": 4 } as React.CSSProperties} {...S} opacity="0.4" />
      <g className="pg-pop" style={{ "--i": 5 } as React.CSSProperties}>
        <path d="M260 244 m-18 0 a18 18 0 1 1 36 0 c0 18 -18 38 -18 38 s-18 -20 -18 -38 Z" fill="#F2B544" />
        <circle cx="260" cy="244" r="6" fill="#fff" />
      </g>
      {[[130, 150], [390, 150], [130, 390], [390, 390]].map(([x, y], k) => (
        <circle key={k} cx={x} cy={y} r="9" fill="#0B766F" opacity="0.5" className="pg-pop" style={{ "--i": 6 + k } as React.CSSProperties} />
      ))}
    </>
  )
}

const ART: Record<string, () => React.JSX.Element> = { rooms: Rooms, match: Match, cabs: Cabs, order: Order, area: Area }

export function TourArt({ id }: { id: string }) {
  const Art = ART[id] ?? Rooms
  return (
    <svg key={id} aria-hidden="true" viewBox="0 0 520 500" preserveAspectRatio="xMidYMid meet" className="pg-draw pointer-events-none absolute inset-0 h-full w-full opacity-60">
      <Art />
    </svg>
  )
}

/** For the dark money section: a receipt and a stack of coins drawn in pale teal either side of the phone. */
export function MoneyArt() {
  const L = { fill: "none", stroke: "#6FE3D4", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const
  const line = (d: string, i: number) => <path d={d} pathLength={1} style={{ "--i": i } as React.CSSProperties} {...L} />
  return (
    <svg aria-hidden="true" viewBox="0 0 560 520" preserveAspectRatio="xMidYMid meet" className="pg-draw pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-30">
      {line("M20 120 V420 l22 -14 l22 14 l22 -14 l22 14 l22 -14 l22 14 V120 Z", 0)}
      {line("M44 170 H128 M44 210 H150 M44 250 H112 M44 290 H140", 1)}
      <circle cx="450" cy="430" r="46" pathLength={1} style={{ "--i": 2 } as React.CSSProperties} {...L} />
      <circle cx="450" cy="392" r="46" pathLength={1} style={{ "--i": 3 } as React.CSSProperties} {...L} />
      <circle cx="450" cy="354" r="46" pathLength={1} style={{ "--i": 4 } as React.CSSProperties} {...L} />
      {line("M436 354 h28 M450 340 v28", 5)}
      {line("M470 120 q30 -40 60 0 M490 90 q20 -26 40 0", 6)}
    </svg>
  )
}
