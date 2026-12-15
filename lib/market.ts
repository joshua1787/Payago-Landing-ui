"use client"

import { useEffect, useState } from "react"

// Which country's version of the site a visitor sees. Worked out in the browser from the
// time zone and language, never sent anywhere. A visitor can switch it, and we remember that.

export type MarketId = "uk" | "in" | "world"

export type Market = {
  id: MarketId
  label: string
  /** "Find ___, share a cab..." */
  housing: string
  /** What the screens are an example of. */
  example: string
  free: string
  /** Folder under /app-screens holding this market's screenshots. */
  screens: string
  /** The arrival line under "Friday, 6pm. New city. Now what?" */
  story: string
  roomsBody: string
  cabsBody: string
  areaBody: string
  moneyBody: string
  closing: string
  chips: { rent: string; cab: string; split: string }
}

export const MARKETS: Record<MarketId, Market> = {
  uk: {
    id: "uk",
    label: "UK",
    housing: "a room or a shared house",
    example: "Screens from PayaGo, with an example set in London. Everything below works today.",
    screens: "newcomer",
    free: "Free to start. Live in the UK. On iPhone, Android and the web.",
    story: "A suitcase, a phone and no idea where the good chip shop is. PayaGo is for that evening: a room, a ride, people to meet and a way to share the costs.",
    roomsBody: "Rooms in shared houses near where you're headed, with the rent, the area and what's included.",
    cabsBody: "Heading the same way from the station or the airport? Join a cab someone else is taking, or post yours. The fare is split for you, and you chat once the host says yes.",
    areaBody: "What's close to you, and a first-week checklist: a UK SIM, a bank account, a GP, telling the council you've moved in.",
    moneyBody: "Rent, the bills, the cab, the group order, the first shop. Type what you spent in the group chat and it becomes a card everyone can see. PayaGo works out who owes whom in the fewest payments.",
    closing: "Moving to a new UK city? Start with your first week.",
    chips: { rent: "£720 a month", cab: "Heathrow T5, 5:00 am", split: "£12 each" },
  },
  in: {
    id: "in",
    label: "India",
    housing: "a room or PG",
    example: "Screens from PayaGo, with an example set in Bengaluru. The names, places and amounts are made up. Everything below works today.",
    screens: "india",
    free: "Free to start. Live in India. On iPhone, Android and the web.",
    story: "A new city for a job or a degree, one bag, a phone and no idea which PG to trust. PayaGo is for that evening: a PG or room, a ride, people to meet and a way to share the costs.",
    roomsBody: "PGs and rooms near where you're headed, with the rent, the area and what's included.",
    cabsBody: "Going the same way, to the station or the office? Join a cab someone else is taking, or post yours. The fare is split for you, and you chat once the host says yes.",
    areaBody: "What's close to you, and a first-week checklist: a SIM, a bank account with UPI, a metro pass, tenant police verification.",
    moneyBody: "Rent, the electricity bill, the cab, the group order, the first shop. Type what you spent in the group chat and it becomes a card everyone can see. PayaGo works out who owes whom in the fewest payments.",
    closing: "Moving to a new city for work or college? Start with your first week.",
    chips: { rent: "₹11,500 a month", cab: "Airport T1, 5:00 am", split: "₹160 each" },
  },
  world: {
    id: "world",
    label: "Elsewhere",
    housing: "a room or a shared home",
    example: "Screens from PayaGo, with an example set in London. We're opening city by city, and everything below works today in the UK and India.",
    screens: "newcomer",
    free: "Free to start. Live in the UK and India, more countries soon. On iPhone, Android and the web.",
    story: "A suitcase, a phone and no idea where anything is. PayaGo is for that evening: a room, a ride, people to meet and a way to share the costs.",
    roomsBody: "See rooms near where you're headed, with the rent, the area and what's included.",
    cabsBody: "Join a cab someone else is taking, or post yours. The fare is split for you, and you chat once the host says yes.",
    areaBody: "What's close to you, and a first-week checklist: a SIM, a bank account, a doctor, an emergency contact.",
    moneyBody: "Rent, the cab, the group order, the first shop. Type what you spent in the group chat and it becomes a card everyone can see. PayaGo works out who owes whom in the fewest payments.",
    closing: "Moving somewhere new? Start with your first week.",
    chips: { rent: "£720 a month", cab: "Airport, 5:00 am", split: "£12 each" },
  },
}

const KEY = "payago-market"

export function detectMarket(): MarketId {
  const saved = window.localStorage.getItem(KEY)
  if (saved === "uk" || saved === "in" || saved === "world") return saved
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
  const lang = navigator.language
  if (zone === "Asia/Kolkata" || zone === "Asia/Calcutta" || lang.endsWith("-IN")) return "in"
  if (zone === "Europe/London" || zone === "Europe/Belfast" || lang.endsWith("-GB")) return "uk"
  return "world"
}

export function useMarket(): [Market, (id: MarketId) => void] {
  const [id, setId] = useState<MarketId>("uk")
  useEffect(() => setId(detectMarket()), [])
  const choose = (next: MarketId) => {
    window.localStorage.setItem(KEY, next)
    setId(next)
  }
  return [MARKETS[id], choose]
}
