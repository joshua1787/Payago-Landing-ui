// PayaGo's signature: a key tag, the thing you're handed on your first day somewhere new.
// Teal tag, amber ring (the light left on). Swings once on load, then rests.

export function KeyTag({ label, sub, className = "", swing = true }: { label: string; sub?: string; className?: string; swing?: boolean }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
      <div className={swing ? "pg-tag-swing origin-top" : "origin-top"}>
        <svg viewBox="0 0 160 300" className="h-auto w-full drop-shadow-[0_18px_24px_rgba(11,60,56,0.25)]">
          {/* ring */}
          <circle cx="80" cy="34" r="26" fill="none" stroke="#F2B544" strokeWidth="7" />
          {/* tag */}
          <path d="M80 54 C 72 54 66 58 62 64 L 26 118 C 20 127 20 134 20 140 L 20 258 C 20 274 32 286 48 286 L 112 286 C 128 286 140 274 140 258 L 140 140 C 140 134 140 127 134 118 L 98 64 C 94 58 88 54 80 54 Z" fill="#0B766F" />
          <circle cx="80" cy="88" r="9" fill="#EAF5F3" />
          <circle cx="80" cy="88" r="9" fill="none" stroke="#0B5B56" strokeWidth="2" />
          <path d="M38 132 L122 132" stroke="#F2B544" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1 7" />
          <text x="80" y="198" textAnchor="middle" fontFamily="Outfit Variable, Outfit, sans-serif" fontWeight="600" fontSize="23" fill="#fff" letterSpacing="-0.5">
            {label}
          </text>
          {sub && (
            <text x="80" y="226" textAnchor="middle" fontFamily="Inter Variable, Inter, sans-serif" fontSize="13" fill="#CDEAE6">
              {sub}
            </text>
          )}
          <path d="M44 262 L116 262" stroke="#6FE3D4" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        </svg>
      </div>
    </div>
  )
}
