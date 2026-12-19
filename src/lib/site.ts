/**
 * Business details shown in the header, footer, contact page and structured data.
 *
 * Anything set to `null` is still missing: the site shows a visible TODO marker in its
 * place and leaves it out of structured data. Never fill these with sample values.
 */
export const site = {
  name: "Vivah Sandesh",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://vivahsandesh.com").replace(/\/$/, ""),

  /** WhatsApp Business number, digits only with country code. WHATSAPP_NUMBER in the environment overrides it. */
  whatsappNumber: process.env.WHATSAPP_NUMBER || "919421192788",

  /** The same number, for calls; shown on the contact page and in the footer. */
  phone: "+91 94211 92788" as string | null,
  email: "vivahsandesh.official@gmail.com" as string | null,

  // TODO(Viraj): real details before launch.
  gstin: null as string | null,
  address: null as null | {
    street: string;
    locality: string;
    city: string;
    region: string;
    postalCode: string;
  },
  /** Google Maps "Embed a map" src URL for the contact page. */
  mapEmbedUrl: null as string | null,
  /** Google Business Profile link, used for reviews from Phase 2. */
  googleBusinessUrl: null as string | null,

  /** WhatsApp reply hours, as proposed in the study doc. Confirm before launch. */
  hours: { opens: "10:00", closes: "20:00" },

  instagram: "https://www.instagram.com/vivahsandesh/",

  /** Cities the team serves first (from the plan). */
  areaServed: ["Mumbai", "Thane", "Nashik", "Pune", "Maharashtra"],

} as const;

/**
 * Plans, priced per event (function), from the "Vivah Sandesh Creative (updated)" deck.
 * Each plan includes everything in the one before it.
 * TODO(Viraj): Essential's price (the deck shows "Base Plan" with no figure). Until then the site says "ask us".
 */
export const plans = [
  { id: "essential", price: null as number | null, guests: 200 },
  { id: "premium", price: 6999 as number | null, guests: 500, popular: true },
  { id: "royal-suite", price: 12999 as number | null, guests: null },
] as const;

/** Wedding content creation (reels and coverage), a separate package in the deck. */
export const contentPackage = { price: 35000 };

export type PlanId = (typeof plans)[number]["id"];

export function formatINR(amount: number) {
  return "₹" + amount.toLocaleString("en-IN");
}
