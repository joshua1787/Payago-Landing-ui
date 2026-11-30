/** A realistic phone frame around a real app screen: titanium edge, side buttons, status bar, Dynamic Island. */
export function IPhone({ src, alt, className = "", priority = false, lit = false, children }: { src?: string; alt?: string; className?: string; priority?: boolean; lit?: boolean; children?: React.ReactNode }) {
  return (
    <div className={`relative ${className}`}>
      {/* side buttons */}
      <span aria-hidden="true" className="absolute -left-[3px] top-[18%] h-[6%] w-[3px] rounded-l bg-[#55555c]" />
      <span aria-hidden="true" className="absolute -left-[3px] top-[27%] h-[10%] w-[3px] rounded-l bg-[#55555c]" />
      <span aria-hidden="true" className="absolute -right-[3px] top-[24%] h-[13%] w-[3px] rounded-r bg-[#55555c]" />
      <div className={`rounded-[15%/7%] p-[3.2%] ${lit ? "bg-[linear-gradient(145deg,#9a9aa2,#3a3a40_30%,#55555c_62%,#2a2a2e)] shadow-[0_0_0_1px_rgba(255,255,255,0.14),inset_0_1px_1px_rgba(255,255,255,0.35),0_60px_140px_-40px_rgba(25,228,204,0.25)]" : "bg-[linear-gradient(145deg,#5b5b62,#26262a_35%,#3d3d43_70%,#1d1d20)] shadow-[0_80px_120px_-60px_rgba(0,0,0,0.55),0_30px_60px_-30px_rgba(0,0,0,0.35)]"}`}>
        <div className="relative overflow-hidden rounded-[12.5%/5.8%] bg-white ring-1 ring-black">
          <div className="relative flex h-[5.2%] min-h-[22px] items-center justify-between bg-white px-[9%] text-[clamp(8px,1.1vw,12px)] font-semibold text-black">
            <span>9:41</span>
            <span aria-hidden="true" className="absolute left-1/2 top-[22%] h-[64%] w-[30%] -translate-x-1/2 rounded-full bg-black" />
            <span aria-hidden="true" className="flex items-center gap-[3px]">
              <span className="inline-block h-[7px] w-[11px] rounded-[2px] border border-black/80" />
            </span>
          </div>
          {children ?? (
            // eslint-disable-next-line @next/next/no-img-element -- static export, images are served as they are
            <img src={src} alt={alt} width={780} height={1688} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} className="block w-full" />
          )}
        </div>
      </div>
    </div>
  )
}
