// Real proof, filled in by a person. Nothing here is invented, and the section stays hidden until it holds something.
// Add a quote only with the person's written OK. Add the user count only from a figure you have just checked.

export type Quote = { text: string; name: string; city: string }
export type Founder = { name: string; role: string; note: string; photo?: string }

export const PROOF: {
  quotes: Quote[]
  users: { count: number; asOf: string } | null
  founder: Founder | null
} = {
  quotes: [],
  users: null,
  // DRAFT from facts already on the About page. Joshua to confirm the Lisbon story and the wording before the site goes live.
  founder: {
    name: "The PayaGo team",
    role: "PayaGo Ltd, England and Wales",
    note: "PayaGo started in 2024, when we tried to plan a group trip to Lisbon and found the hard part wasn't the flights. It was the chats, the links and who owed what. We built PayaGo to fix that, and now it's for the next hard part: your first weeks somewhere new. It's live in the UK and India, and you can write to us any time.",
  },
}
