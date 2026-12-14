// A drawn evening in a shared kitchen, for the India version of the "come home" band.
// Faceless on purpose: it stands for anyone, and it is not a photograph of PayaGo users.

function Person({ x, body, hair, lean = 0 }: { x: number; body: string; hair: string; lean?: number }) {
  return (
    <g transform={`translate(${x} 0) rotate(${lean} 0 520)`}>
      <path d="M-46 640 C-46 560 -34 500 0 500 C34 500 46 560 46 640 Z" fill={body} />
      <circle cx="0" cy="462" r="27" fill="#E3B48A" />
      <path d="M-28 458 C-28 430 -10 428 4 430 C22 432 30 444 28 458 C20 446 8 444 -4 446 C-16 448 -24 452 -28 458 Z" fill={hair} />
    </g>
  )
}

export function HomeScene({ className = "", lit = true }: { className?: string; lit?: boolean }) {
  return (
    <svg
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMaxYMax slice"
      role="img"
      aria-label="An illustration of three flatmates sharing a meal at a kitchen table under a warm lamp, a set of keys hanging on the wall."
      className={className}
    >
      <defs>
        <radialGradient id="hs-lamp" cx="50%" cy="0%" r="75%">
          <stop offset="0" stopColor="#F2B544" stopOpacity="0.5" />
          <stop offset="1" stopColor="#F2B544" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hs-wall" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#12302c" />
          <stop offset="1" stopColor="#0f2420" />
        </linearGradient>
      </defs>
      <rect width="1200" height="700" fill="url(#hs-wall)" />
      {/* window onto a lit street */}
      <g>
        <rect x="640" y="90" width="190" height="230" rx="6" fill="#1b2b44" />
        {[
          [662, 250, 14, 22],
          [690, 222, 12, 18],
          [724, 244, 16, 26],
          [758, 216, 12, 20],
          [786, 246, 14, 24],
        ].map(([x, y, w, h], i) => (
          <rect
            key={x}
            x={x}
            y={y}
            width={w}
            height={h}
            fill="#F7D98B"
            style={{ opacity: lit ? 0.9 : 0.12, transition: `opacity 0.7s ease-out ${0.3 + i * 0.22}s` }}
          />
        ))}
        <path d="M735 90 V320 M640 205 H830" stroke="#0f2420" strokeWidth="8" />
        <rect x="640" y="90" width="190" height="230" rx="6" fill="none" stroke="#0f2420" strokeWidth="10" />
      </g>
      {/* key hooks, the brand's tag hanging by the door */}
      <g>
        <rect x="930" y="150" width="150" height="26" rx="6" fill="#2a1f14" />
        {[955, 1005, 1055].map((x) => (
          <g key={x}>
            <circle cx={x} cy="163" r="4" fill="#d8c9a8" />
            <path d={`M${x} 167 V200`} stroke="#d8c9a8" strokeWidth="2" />
          </g>
        ))}
        <circle cx="1005" cy="212" r="12" fill="none" stroke="#F2B544" strokeWidth="4" />
        <rect x="992" y="228" width="26" height="40" rx="6" fill="#0B766F" />
        <circle cx="1005" cy="238" r="4" fill="#F2B544" />
      </g>
      {/* lamp glow and lamp */}
      <ellipse cx="900" cy="360" rx="380" ry="300" fill="url(#hs-lamp)" style={{ opacity: lit ? 1 : 0, transition: "opacity 1.6s ease-out 0.9s" }} />
      <path d="M900 0 V150" stroke="#d8c9a8" strokeWidth="3" />
      <path d="M850 195 C850 160 872 150 900 150 C928 150 950 160 950 195 Z" fill="#F2B544" />
      <rect x="880" y="195" width="40" height="8" rx="4" fill="#F7D98B" />
      {/* people behind the table */}
      <Person x={700} body="#0B766F" hair="#1b1410" />
      <Person x={880} body="#E8E1D2" hair="#3a2417" lean={2} />
      <Person x={1060} body="#C7612C" hair="#1b1410" lean={-2} />
      {/* table */}
      <rect x="640" y="560" width="500" height="22" rx="6" fill="#8a5a33" />
      <rect x="670" y="582" width="16" height="118" fill="#6e4524" />
      <rect x="1094" y="582" width="16" height="118" fill="#6e4524" />
      {/* the meal: a steaming pot, a bowl, plates */}
      <g transform="translate(970 540) scale(0.85) translate(-900 -540)">
        <path d="M860 560 V528 C860 516 868 510 880 510 H920 C932 510 940 516 940 528 V560 Z" fill="#d9d4c7" />
        <rect x="852" y="505" width="96" height="8" rx="4" fill="#bdb6a4" />
        <path d="M884 490 C874 474 894 468 884 452 M904 490 C894 474 914 468 904 452 M924 490 C914 474 934 468 924 452" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.5" />
        <ellipse cx="700" cy="556" rx="42" ry="8" fill="#f4efe4" />
        <ellipse cx="1060" cy="556" rx="42" ry="8" fill="#f4efe4" />
      </g>
    </svg>
  )
}
