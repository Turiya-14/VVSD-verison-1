"use client";

import { useLocale, useTranslations } from "next-intl";
import {
  createContext,
  type CSSProperties,
  type ReactNode,
  useCallback,
  useContext,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { track } from "@/lib/analytics";
import {
  cleanName,
  demoWedding,
  eventStart,
  formatDay,
  formatTime,
  isValidYmd,
  LOCALE_TAG,
  mapsUrl,
  pick,
  rollForward,
  TZ,
  weddingStart,
} from "@/lib/demo";
import { localePath } from "@/lib/paths";

/* ------------------------------------------------------------------ */
/* URL parameters: ?bride=&groom=&date=YYYY-MM-DD&embed=1               */
/* Read on the client only, so the prerendered page shows the defaults. */
/* ------------------------------------------------------------------ */

const noopSubscribe = () => () => {};
const subscribeHistory = (cb: () => void) => {
  window.addEventListener("popstate", cb);
  return () => window.removeEventListener("popstate", cb);
};

function useSearch() {
  return useSyncExternalStore(
    subscribeHistory,
    () => window.location.search,
    () => "",
  );
}

let mountedAt = 0;
/** "Now" captured once on the client (0 while prerendering). */
function useMountNow() {
  return useSyncExternalStore(
    noopSubscribe,
    () => (mountedAt ||= Date.now()),
    () => 0,
  );
}

let tickNow = 0;
let timer: ReturnType<typeof setInterval> | undefined;
const tickListeners = new Set<() => void>();
function subscribeTick(cb: () => void) {
  tickListeners.add(cb);
  if (!timer) {
    timer = setInterval(() => {
      tickNow = Date.now();
      tickListeners.forEach((l) => l());
    }, 1000);
  }
  return () => {
    tickListeners.delete(cb);
    if (!tickListeners.size && timer) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}
function useTickNow() {
  return useSyncExternalStore(
    subscribeTick,
    () => (tickNow ||= Date.now()),
    () => 0,
  );
}

export function useDemoParams() {
  const search = useSearch();
  const now = useMountNow();
  const p = new URLSearchParams(search);
  const date = p.get("date");
  const customDate = isValidYmd(date) ? date : undefined;
  const weddingYmd = customDate ?? (now ? rollForward(demoWedding.weddingDate, now) : demoWedding.weddingDate);
  return {
    bride: cleanName(p.get("bride")),
    groom: cleanName(p.get("groom")),
    weddingYmd,
    embed: p.get("embed") === "1",
    search,
  };
}

/* ------------------------------------------------------------------ */
/* Text that follows the URL parameters                                */
/* ------------------------------------------------------------------ */

export function CoupleNames({
  className,
  ampClassName,
  layout = "stack",
}: {
  className?: string;
  ampClassName?: string;
  layout?: "stack" | "inline";
}) {
  const locale = useLocale();
  const { bride, groom } = useDemoParams();
  const b = bride ?? pick(demoWedding.bride, locale);
  const g = groom ?? pick(demoWedding.groom, locale);
  // Long names shrink to fit the phone column (minus side art); short names keep the theme's size.
  // 0.62 em is a generous average letter width for the invite serifs at weight 600.
  const fit = (name: string): CSSProperties => ({
    fontSize: `min(1em, calc((min(100vw, 30rem) - 7rem) / ${(name.length * 0.62).toFixed(2)}))`,
  });
  if (layout === "inline") {
    return (
      <span className={className}>
        <span style={fit(b)}>{b}</span> <span className={ampClassName}>&amp;</span> <span style={fit(g)}>{g}</span>
      </span>
    );
  }
  return (
    <span className={className}>
      <span className="block" style={fit(b)}>
        {b}
      </span>
      <span className={`block ${ampClassName ?? ""}`}>&amp;</span>
      <span className="block" style={fit(g)}>
        {g}
      </span>
    </span>
  );
}

export function BrideName() {
  const locale = useLocale();
  const { bride } = useDemoParams();
  return <>{bride ?? pick(demoWedding.bride, locale)}</>;
}

export function GroomName() {
  const locale = useLocale();
  const { groom } = useDemoParams();
  return <>{groom ?? pick(demoWedding.groom, locale)}</>;
}

export function WeddingDay({ className }: { className?: string }) {
  const locale = useLocale();
  const { weddingYmd } = useDemoParams();
  return <span className={className}>{formatDay(weddingStart(weddingYmd), locale)}</span>;
}

const DATE_PARTS = {
  day: { day: "numeric" },
  month: { month: "long" },
  year: { year: "numeric" },
  weekday: { weekday: "long" },
  monthYear: { month: "long", year: "numeric" },
  numeric: { day: "2-digit", month: "2-digit", year: "numeric" },
} satisfies Record<string, Intl.DateTimeFormatOptions>;

/** One part of the wedding date (big numerals, month line, weekday) in the page language. */
export function WeddingDatePart({ part, className }: { part: keyof typeof DATE_PARTS; className?: string }) {
  const locale = useLocale();
  const { weddingYmd } = useDemoParams();
  const text = new Intl.DateTimeFormat(LOCALE_TAG[locale] ?? "en-IN", { ...DATE_PARTS[part], timeZone: TZ }).format(
    weddingStart(weddingYmd),
  );
  return <span className={className}>{part === "numeric" ? text.replace(/\//g, " · ") : text}</span>;
}

/* ------------------------------------------------------------------ */
/* Countdown                                                           */
/* ------------------------------------------------------------------ */

export function Countdown({ cellClassName, numberClassName }: { cellClassName?: string; numberClassName?: string }) {
  const t = useTranslations("demo");
  const now = useTickNow();
  const { weddingYmd } = useDemoParams();
  const target = weddingStart(weddingYmd).getTime();
  const diff = Math.max(0, target - now);
  const parts = now
    ? [Math.floor(diff / 864e5), Math.floor(diff / 36e5) % 24, Math.floor(diff / 6e4) % 60, Math.floor(diff / 1e3) % 60]
    : [null, null, null, null];
  const labels = [t("days"), t("hours"), t("minutes"), t("seconds")];

  if (now && diff === 0) return <p className="text-lg">{t("celebrated")}</p>;

  return (
    <div className="grid grid-cols-4 gap-2" role="timer" aria-live="off">
      {parts.map((n, i) => (
        <div key={labels[i]} className={cellClassName}>
          <span className={numberClassName}>{n === null ? "–" : String(n).padStart(2, "0")}</span>
          <span className="mt-1 block text-[11px] tracking-[0.14em] uppercase opacity-80">{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Events                                                              */
/* ------------------------------------------------------------------ */

export function EventList({
  cardClassName,
  titleClassName,
  buttonClassName,
  ornament,
}: {
  cardClassName?: string;
  titleClassName?: string;
  buttonClassName?: string;
  ornament?: ReactNode;
}) {
  const t = useTranslations("demo");
  const locale = useLocale();
  const { weddingYmd } = useDemoParams();

  return (
    <ul className="space-y-5">
      {demoWedding.events.map((ev) => {
        const start = eventStart(weddingYmd, ev);
        return (
          <li key={ev.id} className={cardClassName}>
            {ornament}
            <h3 className={titleClassName}>{pick(ev.name, locale)}</h3>
            <p className="mt-2 font-semibold">{formatDay(start, locale)}</p>
            <p className="opacity-90">{formatTime(start, locale)}</p>
            <p className="mt-3">
              {pick(ev.venue, locale)}
              <br />
              <span className="opacity-80">{pick(ev.area, locale)}</span>
            </p>
            <p className="mt-2 text-sm opacity-80">
              {t("dress")}: {pick(ev.dress, locale)}
            </p>
            <a href={mapsUrl(ev.mapQuery)} target="_blank" rel="noopener noreferrer" className={buttonClassName}>
              {t("directions")}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* RSVP: demo only, nothing is stored or sent                          */
/* ------------------------------------------------------------------ */

export function RsvpForm({ inputClassName, buttonClassName }: { inputClassName?: string; buttonClassName?: string }) {
  const t = useTranslations("demo");
  const locale = useLocale();
  const [sent, setSent] = useState<string | null>(null);

  if (sent !== null) {
    return (
      <div className="text-center" role="status">
        <p className="font-serif text-2xl">{t("rsvpThanks", { name: sent })}</p>
        <p className="mt-2 opacity-90">{t("rsvpThanksBody")}</p>
        <button type="button" className={`${buttonClassName} mt-5`} onClick={() => setSent(null)}>
          {t("rsvpAgain")}
        </button>
      </div>
    );
  }

  return (
    <form
      className="space-y-5 text-left"
      onSubmit={(e) => {
        e.preventDefault();
        const name = String(new FormData(e.currentTarget).get("name") ?? "").trim();
        setSent(cleanName(name) ?? "");
      }}
    >
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold">{t("rsvpName")}</span>
        <input name="name" required maxLength={40} autoComplete="off" className={inputClassName} />
      </label>
      <fieldset>
        <legend className="mb-2 text-sm font-semibold">{t("rsvpAttending")}</legend>
        <div className="space-y-2">
          {demoWedding.events.map((ev) => (
            <label key={ev.id} className="flex items-center gap-3">
              <input type="checkbox" name="events" value={ev.id} defaultChecked className="h-5 w-5 accent-[var(--d-accent)]" />
              {pick(ev.name, locale)}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid grid-cols-2 gap-3">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">{t("rsvpGuests")}</span>
          <select name="guests" defaultValue="2" className={inputClassName}>
            {Array.from({ length: demoWedding.rsvp.maxGuests }, (_, i) => (
              <option key={i} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">{t("rsvpMeal")}</span>
          <select name="meal" className={inputClassName}>
            {demoWedding.rsvp.meals.map((m) => (
              <option key={m} value={m}>
                {t(`meals.${m}`)}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold">{t("rsvpMessage")}</span>
        <textarea name="message" rows={2} maxLength={200} className={inputClassName} />
      </label>
      <button type="submit" className={`${buttonClassName} w-full`}>
        {t("rsvpSubmit")}
      </button>
      <p className="text-center text-xs opacity-80">{t("rsvpDemoNote")}</p>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Music: a soft tanpura-style drone made in the browser (no file).    */
/* Swap for a licensed track by passing `src`.                          */
/* ------------------------------------------------------------------ */

type AudioCtl = { playing: boolean; start: () => void; stop: () => void };
const AudioCtx = createContext<AudioCtl>({ playing: false, start: () => {}, stop: () => {} });

function startDrone(): () => void {
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AC();
  const master = ctx.createGain();
  master.gain.setValueAtTime(0, ctx.currentTime);
  master.gain.linearRampToValueAtTime(0.16, ctx.currentTime + 2);
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 1400;
  filter.connect(master);
  master.connect(ctx.destination);

  const sa = 146.83; // D3
  const strings = [sa * 0.75, sa, sa, sa / 2]; // Pa, Sa, Sa, low Sa
  const gaps = [0, 0.95, 1.75, 2.55];
  const cycle = 3.6;

  const pluck = (freq: number, at: number) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(0.22, at + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, at + 3.8);
    g.connect(filter);
    for (const [mult, type, level] of [
      [1, "sawtooth", 0.5],
      [2, "sine", 0.35],
      [3, "sine", 0.15],
    ] as const) {
      const o = ctx.createOscillator();
      const og = ctx.createGain();
      o.type = type;
      o.frequency.value = freq * mult;
      og.gain.value = level;
      o.connect(og).connect(g);
      o.start(at);
      o.stop(at + 4);
    }
  };

  let next = ctx.currentTime + 0.1;
  const schedule = () => {
    while (next < ctx.currentTime + 4) {
      strings.forEach((f, i) => pluck(f, next + gaps[i]));
      next += cycle;
    }
  };
  schedule();
  const id = setInterval(schedule, 1000);

  return () => {
    clearInterval(id);
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
    setTimeout(() => void ctx.close(), 800);
  };
}

export function AudioProvider({ children, src }: { children: ReactNode; src?: string | null }) {
  const [playing, setPlaying] = useState(false);
  const stopRef = useRef<(() => void) | null>(null);

  const start = useCallback(() => {
    if (stopRef.current) return;
    if (src) {
      const audio = new Audio(src);
      audio.loop = true;
      void audio.play().catch(() => {});
      stopRef.current = () => audio.pause();
    } else {
      try {
        stopRef.current = startDrone();
      } catch {
        return;
      }
    }
    setPlaying(true);
  }, [src]);

  const stop = useCallback(() => {
    stopRef.current?.();
    stopRef.current = null;
    setPlaying(false);
  }, []);

  return <AudioCtx.Provider value={{ playing, start, stop }}>{children}</AudioCtx.Provider>;
}

export function MusicToggle({ className }: { className?: string }) {
  const t = useTranslations("demo");
  const { playing, start, stop } = useContext(AudioCtx);
  return (
    <button
      type="button"
      onClick={playing ? stop : start}
      aria-pressed={playing}
      aria-label={playing ? t("musicOff") : t("musicOn")}
      title={playing ? t("musicOff") : t("musicOn")}
      className={className}
    >
      <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M9 18V6l10-2v12" />
        <circle cx="6.5" cy="18" r="2.5" />
        <circle cx="16.5" cy="16" r="2.5" />
        {!playing && <path d="M3 3l18 18" />}
      </svg>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Tap-to-open intro                                                   */
/* ------------------------------------------------------------------ */

export function IntroOverlay({
  kind,
  durationMs,
  template,
  className,
  children,
}: {
  kind: string;
  durationMs: number;
  template: string;
  className?: string;
  children: ReactNode;
}) {
  const t = useTranslations("demo");
  const { start } = useContext(AudioCtx);
  const { embed } = useDemoParams();
  const [stage, setStage] = useState<"closed" | "opening" | "gone">("closed");
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  if (stage === "gone") return null;

  const finish = () => {
    clearTimeout(timeout.current);
    setStage("gone");
  };

  const open = () => {
    if (stage === "opening") return finish(); // a second tap skips the animation
    track("demo_open", { template, location: embed ? "template-preview" : "demo" });
    if (!embed) start();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return finish();
    setStage("opening");
    timeout.current = setTimeout(finish, durationMs);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={t("tapToOpen")}
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      }}
      className={`intro intro-${kind} ${stage === "opening" ? "is-opening" : ""} ${className ?? ""}`}
      style={{ ["--intro-ms" as string]: `${durationMs}ms` }}
    >
      {children}
      <p className="intro-hint">{stage === "opening" ? t("skip") : t("tapToOpen")}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* "Made by" link back to the design page                              */
/* ------------------------------------------------------------------ */

export function MadeByLink({ slug, className, children }: { slug: string; className?: string; children: ReactNode }) {
  const locale = useLocale();
  const { embed } = useDemoParams();
  return (
    <a href={localePath(locale, `/invites/${slug}`)} target={embed ? "_top" : undefined} className={className}>
      {children}
    </a>
  );
}
