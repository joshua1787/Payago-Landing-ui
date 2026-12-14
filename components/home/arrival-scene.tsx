import type { MarketId } from "@/lib/market"

// An illustration, not a photograph: someone arriving in a new city at dusk, phone in hand.
// The street changes with the visitor's country. Windows are lit warm, so it reads as a place to belong.

const LIT = "#F6C36B"
const DIM = "#2a3545"
const lit = (i: number, j: number) => (i * 7 + j * 5 + i * j) % 3 !== 0

function Stars() {
  const stars = [[80, 40], [190, 90], [330, 30], [470, 70], [610, 36], [760, 80], [900, 28], [1040, 66], [1140, 110], [260, 140], [690, 120]]
  return (
    <g fill="#fff" opacity="0.7">
      {stars.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.8 : 1.2} />
      ))}
    </g>
  )
}

function Person({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <ellipse cx="22" cy="446" rx="46" ry="6" fill="#000" opacity="0.35" />
      <rect x="10" y="396" width="11" height="48" rx="4" fill="#1b2432" />
      <rect x="26" y="396" width="11" height="48" rx="4" fill="#1b2432" />
      <rect x="0" y="330" width="46" height="74" rx="16" fill="#0B766F" />
      <rect x="0" y="330" width="46" height="18" rx="9" fill="#0f8f86" />
      <circle cx="23" cy="312" r="14" fill="#c98f6b" />
      <path d="M9 310a14 14 0 0 1 28 0c-6-4-22-4-28 0z" fill="#1b1b1b" />
      {/* the arm lifts a phone, and its light falls on the face */}
      <path d="M40 346l24 -6" stroke="#0B766F" strokeWidth="9" strokeLinecap="round" />
      <rect x="60" y="326" width="12" height="20" rx="3" fill="#dff7f4" transform="rotate(-10 66 336)" />
      <circle cx="66" cy="334" r="26" fill="url(#phoneGlow)" />
      {/* a suitcase, and a backpack on the other shoulder */}
      <rect x="74" y="396" width="36" height="46" rx="6" fill="#e2a34a" />
      <rect x="82" y="384" width="20" height="14" rx="3" fill="none" stroke="#a96f20" strokeWidth="3" />
      <rect x="80" y="404" width="24" height="4" rx="2" fill="#a96f20" opacity="0.6" />
      <circle cx="84" cy="444" r="3.5" fill="#222" />
      <circle cx="102" cy="444" r="3.5" fill="#222" />
    </g>
  )
}

function Lamp({ x }: { x: number }) {
  return (
    <g>
      <circle cx={x} cy="300" r="70" fill="url(#lampGlow)" />
      <rect x={x - 2} y="300" width="4" height="140" fill="#1b2432" />
      <rect x={x - 9} y="292" width="18" height="10" rx="4" fill="#ffe2a1" />
    </g>
  )
}

function UkStreet() {
  const colours = ["#3b2f3f", "#2f3d4f", "#4a3b3b", "#34404a", "#443a4d"]
  return (
    <g>
      {Array.from({ length: 9 }, (_, i) => {
        const x = i * 150 - 20
        const h = 170 + ((i * 37) % 3) * 14
        const top = 440 - h
        return (
          <g key={i}>
            <rect x={x} y={top} width="150" height={h} fill={colours[i % colours.length]} />
            <path d={`M${x - 6} ${top} L${x + 75} ${top - 46} L${x + 156} ${top}Z`} fill="#222b38" />
            <rect x={x + 108} y={top - 50} width="14" height="30" fill="#2c2330" />
            <rect x={x + 105} y={top - 56} width="20" height="8" rx="2" fill="#3a2f3f" />
            {[0, 1].map((j) => (
              <g key={j}>
                <rect x={x + 22 + j * 70} y={top + 24} width="38" height="46" rx="3" fill={lit(i, j) ? LIT : DIM} />
                <rect x={x + 22 + j * 70} y={top + 96} width="38" height="46" rx="3" fill={lit(i, j + 3) ? LIT : DIM} />
                <path d={`M${x + 41 + j * 70} ${top + 24}v46M${x + 22 + j * 70} ${top + 47}h38`} stroke="#00000055" strokeWidth="2" />
              </g>
            ))}
            <rect x={x + 62} y={400} width="26" height="40" rx="3" fill={i % 2 ? "#0B766F" : "#6b2e3a"} />
            <circle cx={x + 83} cy={422} r="1.8" fill="#ffe2a1" />
          </g>
        )
      })}
    </g>
  )
}

function IndiaStreet() {
  const colours = ["#37435a", "#4a4458", "#3a4a52", "#53424a"]
  return (
    <g>
      {Array.from({ length: 8 }, (_, i) => {
        const x = i * 160 - 30
        const h = 230 + ((i * 53) % 4) * 22
        const top = 440 - h
        return (
          <g key={i}>
            <rect x={x} y={top} width="150" height={h} fill={colours[i % colours.length]} />
            <rect x={x + 20} y={top - 22} width="34" height="22" rx="3" fill="#2a3340" />
            <rect x={x + 110} y={top - 8} width="22" height="8" fill="#2a3340" />
            {Array.from({ length: Math.floor((h - 40) / 52) }, (_, r) =>
              [0, 1, 2].map((c) => (
                <g key={`${r}-${c}`}>
                  <rect x={x + 16 + c * 44} y={top + 20 + r * 52} width="28" height="30" rx="2" fill={lit(r + i, c) ? LIT : DIM} />
                  <rect x={x + 12 + c * 44} y={top + 48 + r * 52} width="36" height="4" fill="#00000040" />
                </g>
              )),
            )}
          </g>
        )
      })}
      {/* a tree and an auto-rickshaw, the street at dusk */}
      <rect x="610" y="360" width="6" height="80" fill="#2b2320" />
      <circle cx="613" cy="344" r="34" fill="#1e4a3a" />
      <circle cx="590" cy="362" r="24" fill="#1a4132" />
      <g transform="translate(380 372)">
        <path d="M0 40 L8 6 Q10 0 18 0 H86 Q96 0 98 10 L106 40 Z" fill="#1a1d22" />
        <rect x="0" y="34" width="108" height="34" rx="9" fill="#f2c230" />
        <rect x="14" y="14" width="64" height="20" rx="3" fill="#cfe6ee" opacity="0.5" />
        <circle cx="22" cy="70" r="13" fill="#111" /><circle cx="22" cy="70" r="5" fill="#555" />
        <circle cx="88" cy="70" r="13" fill="#111" /><circle cx="88" cy="70" r="5" fill="#555" />
        <circle cx="112" cy="46" r="18" fill="url(#lampGlow)" />
        <circle cx="106" cy="48" r="4" fill="#fff6d0" />
      </g>
    </g>
  )
}

export function ArrivalScene({ market, story }: { market: MarketId; story: string }) {
  const india = market === "in"
  return (
    <section aria-labelledby="arrival-title" className="relative overflow-hidden bg-[#14233a]">
      <svg
        viewBox="0 0 1200 520"
        preserveAspectRatio="xMaxYMax slice"
        role="img"
        aria-label={`An illustration: someone with a suitcase and a phone, arriving at dusk on a ${india ? "street in India" : "street in the UK"}, the windows lit warm.`}
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="dusk" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#0f1b30" />
            <stop offset="0.6" stopColor="#3b4a6b" />
            <stop offset="1" stopColor="#e9a86b" />
          </linearGradient>
          <radialGradient id="lampGlow">
            <stop offset="0" stopColor="#ffd98a" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="phoneGlow">
            <stop offset="0" stopColor="#bfeee9" stopOpacity="0.6" />
            <stop offset="1" stopColor="#bfeee9" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1200" height="520" fill="url(#dusk)" />
        <Stars />
        {india ? <IndiaStreet /> : <UkStreet />}
        <rect y="440" width="1200" height="80" fill="#0e1822" />
        <rect y="440" width="1200" height="5" fill="#1d2a3a" />
        <Lamp x={780} />
        <Lamp x={1090} />
        <Person x={900} />
      </svg>
      {/* a soft shade behind the words, so they read over the lit windows */}
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,27,48,0.92)_0%,rgba(15,27,48,0.7)_38%,rgba(15,27,48,0)_62%)] lg:bg-[linear-gradient(90deg,rgba(15,27,48,0.9)_0%,rgba(15,27,48,0.72)_36%,rgba(15,27,48,0)_62%)]" />
      <div className="relative z-10 mx-auto flex min-h-[600px] max-w-7xl items-start px-6 pb-72 pt-16 sm:min-h-[560px] sm:pb-48 sm:pt-20 lg:min-h-[520px] lg:pb-24">
        <div className="max-w-[34rem]">
          <h2 id="arrival-title" className="font-display text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-white [text-shadow:0_2px_24px_rgba(8,14,28,0.6)]">
            Friday, 6pm. New city. Now what?
          </h2>
          <p className="mt-5 text-[18px] leading-[1.55] text-white/85 [text-shadow:0_1px_16px_rgba(8,14,28,0.6)] sm:text-[20px]">
            {story}
          </p>
        </div>
      </div>
    </section>
  )
}
