"use client"

import { useInView } from "@/lib/use-in-view"
import { HomeScene } from "@/components/home/home-scene"

// Real photographs, used for mood. They are stock photos from Unsplash, not PayaGo users,
// and the page says so in small print under each one.

export function PhotoStory({ story }: { story: string }) {
  return (
    <section aria-labelledby="arrival-title" className="grid bg-[#F3EFE7] lg:grid-cols-[0.8fr_1.2fr]">
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, images are served as they are */}
      <img
        src="/photos/london-terrace.webp"
        alt="A street of terraced houses in London, in late afternoon light."
        width={1100}
        height={1650}
        loading="lazy"
        decoding="async"
        className="h-[26rem] w-full object-cover lg:h-full lg:min-h-[40rem]"
      />
      <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-20 lg:py-24">
        <h2 id="arrival-title" className="max-w-[34rem] font-display text-[clamp(2.4rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-[#0F172A]">
          Friday, 6pm. New city. Now what?
        </h2>
        <p className="mt-6 max-w-[30rem] text-[19px] leading-[1.6] text-[#3b4658]">
          {story}
        </p>
        <p className="mt-10 text-[12px] text-[#4b5563]">Photograph: Unsplash</p>
      </div>
    </section>
  )
}

export function PeopleBand({ drawn = false }: { drawn?: boolean }) {
  const [ref, seen] = useInView<HTMLElement>(0.4)
  return (
    <section ref={ref} aria-labelledby="people-title" className="relative isolate overflow-hidden bg-[#0C1311]">
      {drawn ? (
        <HomeScene lit={seen} className="absolute inset-0 -z-10 h-full w-full" />
      ) : (
        <>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, images are served as they are */}
      <img
        src="/photos/keys-door.webp"
        alt="A hand holding a set of house keys in front of a front door."
        width={1800}
        height={1200}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
        </>
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(12,19,17,0.94)_0%,rgba(12,19,17,0.86)_55%,rgba(12,19,17,0.25)_100%)] lg:bg-[linear-gradient(90deg,rgba(12,19,17,0.88)_0%,rgba(12,19,17,0.55)_48%,rgba(12,19,17,0.05)_100%)]" />
      <div className="mx-auto flex min-h-[34rem] max-w-7xl flex-col justify-end px-6 pb-14 pt-24 sm:min-h-[40rem] lg:pb-20">
        <h2 id="people-title" className="max-w-[36rem] font-display text-[clamp(2.4rem,5.4vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-white">
          Somewhere to come home to.
        </h2>
        <p className="mt-5 max-w-[30rem] text-[18px] leading-[1.6] text-white/80">
          A room and a ride get you started. What you&apos;re really after is somewhere to belong: a door that opens, people to cook with on a Sunday, a plan on a Friday.
        </p>
        <p className="mt-8 text-[12px] text-white/75">{drawn ? "Illustration: PayaGo" : "Photograph: Unsplash"}</p>
      </div>
    </section>
  )
}
