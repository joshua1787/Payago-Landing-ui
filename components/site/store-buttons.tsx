import { APP_STORE_URL, PLAY_URL } from "@/lib/local-money"
import { APP_URL, primaryLink, quietLink } from "@/components/site/page-parts"

export function StoreButtons({ start = "Start free in your browser" }: { start?: string }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <a href={APP_URL} className={primaryLink}>{start}</a>
      <a href={APP_STORE_URL} className={quietLink}>App Store</a>
      <a href={PLAY_URL} className={quietLink}>Google Play</a>
    </div>
  )
}
