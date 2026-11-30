"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Cookie } from "lucide-react"

import { notifyAnalyticsConsent } from "@/lib/analytics"

type CookieConsent = "accepted" | "declined"

function normalizePathname(pathname: string | null) {
    if (!pathname || pathname === "/") return pathname
    return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname
}

function isScanFlowPath(pathname: string | null) {
    const normalized = normalizePathname(pathname)
    return normalized === "/qr" || normalized === "/early-access"
}

// Staff-only pages carry no analytics, so there's nothing to consent to.
function isAdminPath(pathname: string | null) {
    return normalizePathname(pathname)?.startsWith("/admin") ?? false
}

export function CookieBanner() {
    const pathname = usePathname()
    const isScanFlow = isScanFlowPath(pathname) || isAdminPath(pathname)
    const [show, setShow] = useState(false)

    useEffect(() => {
        if (isScanFlow) {
            setShow(false)
            return
        }

        const consent = localStorage.getItem("payago-cookie-consent")
        if (consent === "accepted") {
            notifyAnalyticsConsent("granted")
            return
        }

        if (consent === "declined") {
            notifyAnalyticsConsent("denied")
            return
        }

        setShow(true)
    }, [isScanFlow])

    const saveConsent = (consent: CookieConsent) => {
        localStorage.setItem("payago-cookie-consent", consent)
        setShow(false)
        notifyAnalyticsConsent(consent === "accepted" ? "granted" : "denied")
    }

    const accept = () => saveConsent("accepted")

    const decline = () => {
        saveConsent("declined")
    }

    if (isScanFlow || !show) return null

    return (
        <div
            className="fixed bottom-3 left-3 right-3 z-[9999] pointer-events-none sm:bottom-4"
            role="dialog"
            aria-label="Cookie consent"
            aria-live="polite"
            style={{ contain: "layout paint" }}
        >
            <div className="pointer-events-auto mx-auto flex max-w-3xl flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-sm backdrop-blur sm:flex-nowrap">
                <p className="min-w-0 flex-1 text-[13px] leading-snug text-slate-600">
                    <Cookie aria-hidden="true" className="mr-1.5 inline h-4 w-4 -translate-y-px text-[#C9A962]" />
                    Optional analytics cookies help us improve the site.{" "}
                    <Link href="/cookie-policy" className="text-slate-900 underline underline-offset-2">
                        Cookie policy
                    </Link>
                </p>
                <div className="flex flex-shrink-0 items-center gap-2">
                    <button
                        onClick={decline}
                        className="rounded-full border border-slate-200 px-4 py-1.5 text-[13px] font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-800"
                    >
                        Decline
                    </button>
                    <button
                        onClick={accept}
                        className="rounded-full bg-[#0F172A] px-4 py-1.5 text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
                    >
                        Accept all
                    </button>
                </div>
            </div>
        </div>
    )
}
