import { APP_URL, primaryLink } from "@/components/site/page-parts"

/** The end of a guide: the one thing PayaGo does for a group today. */
export function BlogCta({ title = "Splitting the costs with your group?" }: { title?: string }) {
  return (
    <div className="mt-12 rounded-[28px] bg-[#F5F5F7] p-7 sm:p-8">
      <p className="font-display text-[22px] font-semibold tracking-[-0.02em] text-black">{title}</p>
      <p className="mt-2 text-[16px] leading-[1.55] text-[#6E6E73]">
        Make a free group in PayaGo and add each bill as it happens, by typing it, saying it or scanning the receipt. Everyone sees their share, and settling up takes the fewest payments.
      </p>
      <a href={APP_URL} className={`${primaryLink} mt-5`}>Start free</a>
    </div>
  )
}
