type PayagoWordmarkProps = {
    className?: string
}

/** The PayaGo mark: the key tag, then the name. Colours inside the tag stay fixed. */
export function PayagoMark({ className = "h-[1.3em] w-auto" }: { className?: string }) {
    return (
        <svg viewBox="20 4 72 94" aria-hidden="true" className={className}>
            <path d="M46 8 L64 8 A 27 27 0 0 1 64 62 L50 62 L50 92 Q50 94 48 94 L28 94 Q26 94 26 92 L26 28 Z" fill="#0B766F" stroke="#0B766F" strokeWidth="3" strokeLinejoin="round" />
            <circle cx="62" cy="35" r="10.5" fill="#F2B544" />
        </svg>
    )
}

export function PayagoWordmark({ className }: PayagoWordmarkProps) {
    return (
        <span
            aria-label="PayaGo"
            className={`inline-flex items-center gap-[0.35em] text-[1.35rem] leading-none text-slate-950 ${className ?? ""}`}
        >
            <PayagoMark />
            <span aria-hidden="true" className="inline-flex items-baseline font-display font-extrabold tracking-[-0.045em]" style={{ fontFamily: '"Bricolage Grotesque Variable", "Outfit Variable", sans-serif' }}>
                <span>Paya</span>
                <span className="text-[#0B766F]">Go</span>
            </span>
        </span>
    )
}
