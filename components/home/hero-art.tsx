import type { MarketId } from "@/lib/market"

// Drawn city edge for the bottom of the hero: terraced roofs for the UK, apartment blocks for India.
// Quiet teal tints, a few lit windows. Decorative only.

function Windows({ items }: { items: [number, number][] }) {
  return (
    <>
      {items.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="7" height="10" rx="1.5" fill="#F2B544" opacity="0.85" />
      ))}
    </>
  )
}

function UkRoofs() {
  // Eleven terraced houses of slightly different heights, each with a chimney.
  const houses = [
    [0, 92], [120, 104], [240, 88], [360, 100], [480, 94], [600, 108],
    [720, 90], [840, 102], [960, 96], [1080, 106], [1200, 92],
  ]
  return (
    <g>
      {houses.map(([x, h], i) => (
        <g key={x} fill={i % 2 ? "#0B766F" : "#0a5f59"} opacity={i % 2 ? 0.11 : 0.15}>
          <rect x={x + 6} y={220 - h} width="108" height={h} />
          <path d={`M${x} ${220 - h} L${x + 60} ${200 - h - 28} L${x + 120} ${220 - h} Z`} />
          <rect x={x + 84} y={192 - h - 28} width="11" height="26" />
        </g>
      ))}
      <Windows items={[[44, 150], [164, 138], [404, 142], [644, 136], [884, 140], [1004, 144], [1244, 150], [524, 150]]} />
    </g>
  )
}

function IndiaBlocks() {
  // Mid-rise apartment blocks with roof water tanks, and a palm at either end.
  const blocks = [
    [0, 120, 90], [100, 150, 84], [196, 104, 96], [304, 168, 88], [404, 132, 92],
    [508, 112, 100], [620, 160, 86], [718, 126, 94], [824, 172, 90], [926, 108, 96], [1034, 146, 88], [1134, 118, 100],
  ]
  return (
    <g>
      {blocks.map(([x, h, w], i) => (
        <g key={x} fill={i % 2 ? "#0B766F" : "#0a5f59"} opacity={i % 2 ? 0.11 : 0.15}>
          <rect x={x} y={220 - h} width={w} height={h} />
          <rect x={x + w * 0.3} y={220 - h - 14} width="22" height="14" rx="3" />
          <rect x={x + w * 0.3 - 2} y={220 - h - 3} width="26" height="3" />
        </g>
      ))}
      {[40, 1168].map((x) => (
        <g key={x} stroke="#0a5f59" opacity="0.2" fill="none" strokeWidth="3" strokeLinecap="round">
          <path d={`M${x} 220 Q${x + 6} 160 ${x + 2} 116`} />
          <path d={`M${x + 2} 116 Q${x - 22} 104 ${x - 36} 116 M${x + 2} 116 Q${x + 26} 100 ${x + 40} 114 M${x + 2} 116 Q${x - 6} 92 ${x - 20} 88 M${x + 2} 116 Q${x + 14} 90 ${x + 30} 88`} />
        </g>
      ))}
      <Windows items={[[22, 124], [120, 100], [218, 140], [324, 82], [424, 118], [530, 138], [640, 90], [738, 124], [846, 78], [946, 142], [1056, 104], [1160, 132]]} />
    </g>
  )
}

export function Skyline({ market, className = "" }: { market: MarketId; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1320 220"
      preserveAspectRatio="xMidYMax slice"
      className={`pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[11rem] w-full lg:h-[14rem] ${className}`}
    >
      {market === "in" ? <IndiaBlocks /> : <UkRoofs />}
      <rect y="218" width="1320" height="2" fill="#0B766F" opacity="0.18" />
    </svg>
  )
}

/** Small cards that float beside the hero phone. They repeat what the app screens already show. */
export function FloatChips({ chips }: { chips: { rent: string; cab: string; split: string } }) {
  const base =
    "pg-float absolute z-20 hidden rounded-2xl border border-[#0F172A]/10 bg-white/95 px-4 py-3 shadow-[0_18px_40px_-20px_rgba(12,19,17,0.45)] backdrop-blur lg:block"
  return (
    <div aria-hidden="true">
      <div className={`${base} -left-6 top-24 xl:-left-14`} style={{ "--f": "0s" } as React.CSSProperties}>
        <p className="font-display text-[19px] font-semibold leading-tight tracking-[-0.02em] text-[#0F172A]">{chips.rent}</p>
        <p className="mt-0.5 text-[13px] text-[#475569]">Rent, area and what&apos;s included</p>
      </div>
      <div className={`${base} -right-4 bottom-40 xl:-right-12`} style={{ "--f": "1.2s" } as React.CSSProperties}>
        <p className="font-display text-[17px] font-semibold leading-tight tracking-[-0.02em] text-[#0F172A]">{chips.cab}</p>
        <p className="mt-0.5 text-[13px] text-[#0B766F]">3 seats left · Ask to join</p>
      </div>
      <div className={`${base} -left-2 bottom-16 xl:-left-10`} style={{ "--f": "2.4s" } as React.CSSProperties}>
        <p className="font-display text-[19px] font-semibold leading-tight tracking-[-0.02em] text-[#0B766F]">{chips.split}</p>
        <p className="mt-0.5 text-[13px] text-[#475569]">Split four ways, in one tap</p>
      </div>
    </div>
  )
}
