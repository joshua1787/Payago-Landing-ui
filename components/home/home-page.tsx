import { HomeNav } from "@/components/home/home-nav"
import { NewcomerHome } from "@/components/home/newcomer-home"
import { SiteFooter } from "@/components/site/site-footer"

const APP_URL = "https://app.payago.in"

export function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      <HomeNav appUrl={APP_URL} />
      <main className="pg-flush">
        <NewcomerHome />
      </main>
      <SiteFooter />
    </div>
  )
}
