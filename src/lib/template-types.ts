/** Shared between the server loader and the client store, so no Node imports here. */

export const TRADITIONS = [
  "marathi",
  "hindu-north",
  "gujarati",
  "south-indian",
  "muslim",
  "sikh",
  "christian",
] as const;
export const STYLES = ["floral", "royal", "illustrated", "animated"] as const;
export const EVENTS = [
  "wedding",
  "engagement",
  "haldi",
  "mehendi",
  "sangeet",
  "reception",
  "save-the-date",
] as const;
export const LANGUAGES = ["en", "mr", "hi"] as const;
export const BADGES = ["new", "trending", "most-loved"] as const;

export type Tradition = (typeof TRADITIONS)[number];
export type Style = (typeof STYLES)[number];
export type EventType = (typeof EVENTS)[number];
export type Language = (typeof LANGUAGES)[number];
export type Badge = (typeof BADGES)[number];

export type Localized = { en: string; mr: string; hi?: string };

export type Template = {
  slug: string;
  order: number;
  name: Localized;
  description: Localized;
  traditions: Tradition[];
  style: Style;
  events: EventType[];
  languages: Language[];
  /** The first plan this design is available on (see plans in src/lib/site.ts). */
  plan: "essential" | "premium" | "royal-suite";
  badges: Badge[];
  /** 3 to 5 second muted loop, MP4. Null until the clip exists. */
  previewVideo: string | null;
  poster: string;
  /** Live demo invite. Null until Phase 2 builds it. */
  demoUrl: string | null;
};


export type StoreFilters = {
  tradition?: Tradition;
  style?: Style;
  event?: EventType;
  language?: Language;
};

/** Gallery filters. Price is deliberately not one: the gallery is for choosing a look, plans come later. */
export const FILTER_KEYS = ["tradition", "style", "event", "language"] as const;
export type FilterKey = (typeof FILTER_KEYS)[number];

export const FILTER_OPTIONS: Record<FilterKey, readonly string[]> = {
  tradition: TRADITIONS,
  style: STYLES,
  event: EVENTS,
  language: LANGUAGES,
};

export function matches(t: Template, f: StoreFilters) {
  if (f.tradition && !t.traditions.includes(f.tradition)) return false;
  if (f.style && t.style !== f.style) return false;
  if (f.event && !t.events.includes(f.event)) return false;
  if (f.language && !t.languages.includes(f.language)) return false;
  return true;
}

export function localized(value: Localized, locale: string) {
  return (value as Record<string, string | undefined>)[locale] ?? value.en;
}
