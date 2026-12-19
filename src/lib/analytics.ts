/**
 * GA4 event names. Keep these the same in every phase so reports stay comparable.
 * Phase 2 adds demo_open, video_play and voice_play; Phase 3 adds quiz_complete.
 */
export type AnalyticsEvent =
  | "whatsapp_click"
  | "pricing_view"
  | "plan_select"
  | "demo_open"
  | "video_play"
  | "voice_play"
  | "quiz_complete";

type Gtag = (command: "event", name: string, params?: Record<string, unknown>) => void;

export function track(event: AnalyticsEvent, params: Record<string, string | undefined> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined));
  if (gtag) {
    gtag("event", event, clean);
  } else if (process.env.NODE_ENV === "development") {
    console.info("[analytics]", event, clean);
  }
}
