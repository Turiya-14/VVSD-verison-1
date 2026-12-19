import data from "@content/demo-wedding.json";

/** Shared by server and client: no Node imports. */

export type L3 = { en: string; mr: string; hi: string };

export type DemoEvent = {
  id: string;
  /** Days relative to the wedding day (Haldi the day before is -1). */
  dayOffset: number;
  /** 24h local time in India, "HH:MM". */
  time: string;
  name: L3;
  venue: L3;
  area: L3;
  mapQuery: string;
  dress: L3;
};

export type DemoWedding = {
  bride: L3;
  groom: L3;
  brideFamily: { parents: L3; place: L3 };
  groomFamily: { parents: L3; place: L3 };
  invocation: L3;
  invitation: L3;
  /** "YYYY-MM-DD" */
  weddingDate: string;
  events: DemoEvent[];
  rsvp: { meals: string[]; maxGuests: number };
  shagun: { upiId: string | null };
};

export const demoWedding = data as unknown as DemoWedding;

/** Templates that have a live demo, in the order the plan lists them. */
export const DEMO_STYLES = ["pastel-floral", "royal-red-gold", "royal-palace", "vintage-sketch", "animated-story"] as const;
export type DemoStyle = (typeof DEMO_STYLES)[number];

export function isDemoStyle(s: string): s is DemoStyle {
  return (DEMO_STYLES as readonly string[]).includes(s);
}

export function pick(value: L3, locale: string) {
  return (value as Record<string, string>)[locale] ?? value.en;
}

export const LOCALE_TAG: Record<string, string> = { en: "en-IN", mr: "mr-IN", hi: "hi-IN" };
export const TZ = "Asia/Kolkata";

function addDays(ymd: string, days: number) {
  const [y, m, d] = ymd.split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + days));
  return t.toISOString().slice(0, 10);
}

/** The moment an event starts, India time. */
export function eventStart(weddingYmd: string, ev: Pick<DemoEvent, "dayOffset" | "time">) {
  return new Date(`${addDays(weddingYmd, ev.dayOffset)}T${ev.time}:00+05:30`);
}

export function weddingStart(weddingYmd: string) {
  const main = demoWedding.events.find((e) => e.dayOffset === 0) ?? demoWedding.events[0];
  return eventStart(weddingYmd, main);
}

/** Keeps the default demo in the future: moves the date on a year at a time once it has passed. */
export function rollForward(weddingYmd: string, now: number) {
  let ymd = weddingYmd;
  for (let i = 0; i < 20 && weddingStart(ymd).getTime() + 12 * 3600e3 < now; i++) {
    ymd = `${Number(ymd.slice(0, 4)) + 1}${ymd.slice(4)}`;
  }
  return ymd;
}

export function isValidYmd(s: string | null | undefined): s is string {
  if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

export function formatDay(date: Date, locale: string) {
  return new Intl.DateTimeFormat(LOCALE_TAG[locale] ?? "en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TZ,
  }).format(date);
}

export function formatShortDate(date: Date, locale: string) {
  return new Intl.DateTimeFormat(LOCALE_TAG[locale] ?? "en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TZ,
  }).format(date);
}

export function formatTime(date: Date, locale: string) {
  return new Intl.DateTimeFormat(LOCALE_TAG[locale] ?? "en-IN", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: TZ,
  }).format(date);
}

/** Day, month and year as numbers in India time, for big date treatments. */
export function dateParts(date: Date) {
  const parts = new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: TZ,
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return { day: get("day"), month: get("month"), year: get("year") };
}

export function mapsUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** Cleans a name typed into "Try it with your names" before it is shown. */
export function cleanName(v: string | null | undefined) {
  if (!v) return undefined;
  const s = v.replace(/[\u0000-\u001f\u007f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 30);
  return s || undefined;
}
