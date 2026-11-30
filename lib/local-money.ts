// The visitor's own money: rupees in India, pounds in the UK, and the local currency
// (dollars, euros and more) everywhere else. Worked out in the browser from the time
// zone and language, and never sent anywhere.

export type Region = "IN" | "GB" | "INTL"

export type LocalMoney = {
  region: Region
  symbol: string
  /** The food delivery app people here paste orders from. */
  food: string
  foodApps: string[]
  cafe: string
  transit: string
  /** How someone here would say they paid for a cab. */
  cabLine: string
  home: { lat: number; lng: number; name: string }
  expenseChips: string[]
  orbitCards: { label: string; amount: string; detail: string }[]
  leftToday: string
  /** Multiplies the trip demo's example prices, which are written in pounds. */
  tripRate: number
  tripRound: number
  numberLocale: string
}

export const POUNDS: LocalMoney = {
  region: "GB",
  symbol: "£",
  food: "Deliveroo",
  foodApps: ["Deliveroo", "Uber Eats", "Uber"],
  cafe: "Pret A Manger",
  transit: "Oyster top-up",
  cabLine: "I got the cab, 24 quid, me Ravi and Meena",
  home: { lat: 51.5, lng: -0.12, name: "London" },
  expenseChips: ["£84 dinner", "£420 for the flat", "taxi 18.50", "60 for Sam"],
  orbitCards: [
    { label: "Dinner", amount: "£84.00", detail: "£21.00 each" },
    { label: "The flat", amount: "£420.00", detail: "£105.00 each" },
    { label: "Taxi", amount: "£18.50", detail: "£4.63 each" },
  ],
  leftToday: "£24",
  tripRate: 1,
  tripRound: 10,
  numberLocale: "en-GB",
}

export const RUPEES: LocalMoney = {
  region: "IN",
  symbol: "₹",
  food: "Swiggy",
  foodApps: ["Swiggy", "Zomato", "Zepto", "Blinkit", "BigBasket", "Instamart", "Uber"],
  cafe: "Swiggy",
  transit: "Metro card top-up",
  cabLine: "Auto ka 180 maine diya, Ravi aur Meena ke saath",
  home: { lat: 28.61, lng: 77.21, name: "Delhi" },
  expenseChips: ["₹840 dinner", "₹24,000 for the flat", "auto 180", "600 for Sam"],
  orbitCards: [
    { label: "Dinner", amount: "₹840.00", detail: "₹210.00 each" },
    { label: "The flat", amount: "₹24,000.00", detail: "₹6,000.00 each" },
    { label: "Taxi", amount: "₹420.00", detail: "₹105.00 each" },
  ],
  leftToday: "₹640",
  tripRate: 100,
  tripRound: 1000,
  numberLocale: "en-IN",
}

/** Everywhere else: the demo amounts read naturally in dollars or euros, so only the sign changes. */
function local(symbol: string, numberLocale: string, home: LocalMoney["home"], extra: Partial<LocalMoney> = {}): LocalMoney {
  const word = symbol === "€" ? "euros" : symbol === "AED " ? "dirhams" : "bucks"
  return {
    ...POUNDS,
    region: "INTL",
    symbol,
    numberLocale,
    home,
    food: "Uber Eats",
    foodApps: ["Uber Eats", "DoorDash", "Uber"],
    cafe: "Starbucks",
    transit: "Transit card top-up",
    cabLine: `I got the cab, 24 ${word}, me Ravi and Meena`,
    expenseChips: [`${symbol}84 dinner`, `${symbol}420 for the flat`, "taxi 18.50", "60 for Sam"],
    orbitCards: POUNDS.orbitCards.map((c) => ({ ...c, amount: c.amount.replace("£", symbol), detail: c.detail.replace("£", symbol) })),
    leftToday: `${symbol}24`,
    ...extra,
  }
}

const EURO = new Set(["DE", "FR", "ES", "IT", "NL", "IE", "PT", "AT", "BE", "FI", "GR", "LU", "SK", "SI", "EE", "LV", "LT", "HR", "MT", "CY"])
const EURO_ZONES = /^Europe\/(Berlin|Paris|Madrid|Rome|Amsterdam|Dublin|Lisbon|Vienna|Brussels|Helsinki|Athens|Luxembourg|Bratislava|Ljubljana|Tallinn|Riga|Vilnius|Zagreb|Malta|Nicosia)$/

function countryFromBrowser(zone: string): string {
  // The clock first: a phone's language is often US English wherever its owner lives.
  if (zone === "Asia/Kolkata" || zone === "Asia/Calcutta") return "IN"
  if (zone === "Europe/London") return "GB"
  if (EURO_ZONES.test(zone)) return "DE"
  if (zone === "Asia/Dubai") return "AE"
  if (zone === "Asia/Singapore") return "SG"
  if (zone.startsWith("Australia/")) return "AU"
  if (/^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|Regina|St_Johns)$/.test(zone)) return "CA"
  if (zone.startsWith("America/")) return "US"
  for (const lang of navigator.languages ?? [navigator.language]) {
    const region = lang.split("-")[1]?.toUpperCase()
    if (region && region.length === 2) return region
  }
  return "US"
}

export function detectMoney(): LocalMoney {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? ""
  const country = countryFromBrowser(zone)
  if (country === "IN") return RUPEES
  if (country === "GB") return POUNDS
  if (EURO.has(country)) return local("€", "en-IE", { lat: 48.86, lng: 2.35, name: "Paris" })
  if (country === "CA") return local("C$", "en-CA", { lat: 43.65, lng: -79.38, name: "Toronto" })
  if (country === "AU") return local("A$", "en-AU", { lat: -33.87, lng: 151.21, name: "Sydney" })
  if (country === "SG") return local("S$", "en-SG", { lat: 1.35, lng: 103.82, name: "Singapore" }, { foodApps: ["GrabFood", "foodpanda", "Grab"], food: "GrabFood" })
  if (country === "AE") return local("AED ", "en-AE", { lat: 25.2, lng: 55.27, name: "Dubai" }, { foodApps: ["Talabat", "Deliveroo", "Careem"], food: "Talabat" })
  return local("$", "en-US", { lat: 40.71, lng: -74.0, name: "New York" })
}

/** Currencies the app works in today (matches the app's own list). */
export const APP_CURRENCIES = ["₹", "£", "$", "€", "AED", "SAR", "C$", "A$", "¥", "S$"]

export const PLAY_URL = "https://play.google.com/store/apps/details?id=com.payago.app"
export const APP_STORE_URL = "https://apps.apple.com/app/payago-split-expenses/id6814120043"
