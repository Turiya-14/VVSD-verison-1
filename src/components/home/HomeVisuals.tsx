import dashboard from "@content/dashboard-demo.json";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import type { CSSProperties } from "react";
import { Link } from "@/i18n/navigation";
import { demoWedding, pick } from "@/lib/demo";
import { localized } from "@/lib/template-types";
import { getTemplates } from "@/lib/templates";
import "./home.css";

const css = (o: Record<string, string | number>) => o as CSSProperties;

/* ---------------------------------------------------------------- */
/* Hero: a phone where the product tells its own story              */
/* ---------------------------------------------------------------- */

export async function HeroChat() {
  const t = await getTranslations("home.hero.chat");
  const locale = await getLocale();
  const couple = `${pick(demoWedding.bride, locale)} & ${pick(demoWedding.groom, locale)}`;
  const bubble = "chat-b max-w-[86%] rounded-2xl bg-white px-3 py-2 text-[13px] leading-snug text-ink shadow-sm";

  return (
    <div className="relative mx-auto w-[min(82vw,320px)]">
      <div className="relative aspect-[9/18.5] rounded-[2.6rem] border-[10px] border-ink bg-ink shadow-2xl shadow-maroon/30">
        <div className="absolute top-2 left-1/2 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-ink" />
        <div className="flex h-full flex-col overflow-hidden rounded-[1.9rem] bg-[#F1E9DF]" role="img" aria-label={t("label")}>
          <div className="flex items-center gap-2.5 bg-maroon px-4 pt-8 pb-3 text-white">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-maroon-deep">
              <Image src="/brand/logo-mark.png" alt="" width={240} height={240} className="h-6 w-6" />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold">Vivah Sandesh</span>
              <span className="block text-[11px] text-white/75">{t("status")}</span>
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-end gap-2.5 p-3">
            {/* 1. the invite arrives */}
            <div className={`${bubble} rounded-tl-sm p-1.5`}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image src="/templates/pastel-floral.webp" alt="" fill sizes="260px" className="object-cover object-[50%_40%]" />
              </div>
              <p className="px-1.5 pt-2">{t("invite", { couple })}</p>
              <p className="mt-2 border-t border-ink/10 pt-1.5 text-center text-[13px] font-semibold text-maroon">{t("open")}</p>
            </div>
            {/* 2. the guest replies */}
            <div className={`${bubble} out self-end rounded-br-sm bg-[#E3F1D5]`}>
              <span className="font-semibold text-[#2E6B1F]">✓ </span>
              {t("rsvp")}
            </div>
            {/* 3. a reminder the day before */}
            <div className={`${bubble} rounded-tl-sm`}>
              <span aria-hidden>🔔 </span>
              {t("reminder")}
            </div>
            {/* 4. a voice call for elders */}
            <div className={`${bubble} flex items-center gap-2.5 rounded-tl-sm`}>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-maroon text-white">
                <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                  <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z" />
                </svg>
              </span>
              <span className="flex-1">
                <span className="block font-semibold">{t("call")}</span>
                <span aria-hidden className="wave mt-1 flex h-4 items-center gap-[3px] text-maroon/70">
                  {Array.from({ length: 14 }, (_, i) => (
                    <span key={i} />
                  ))}
                </span>
              </span>
              <span className="text-[11px] text-ink-soft">0:15</span>
            </div>
            {/* 5. the entry pass */}
            <div className={`${bubble} flex items-center gap-3 rounded-tl-sm`}>
              <MiniQr className="h-11 w-11 shrink-0" />
              <span>
                <span className="block font-semibold">{t("pass")}</span>
                <span className="block text-[12px] text-ink-soft">{t("passSub")}</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* status chips floating beside the phone */}
      <p className="float-chip absolute top-[18%] -left-6 hidden rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-ink shadow-lg sm:-left-16 sm:block">
        <span className="text-[#34B7F1]">✓✓</span> {t("chipDelivered")}
      </p>
      <p className="float-chip c2 absolute top-[48%] -right-6 hidden rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-ink shadow-lg sm:-right-14 sm:block">
        <span className="text-[#2E6B1F]">●</span> {t("chipRsvp")}
      </p>
      <p className="float-chip c3 absolute bottom-[14%] -left-4 hidden rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-ink shadow-lg sm:-left-12 sm:block">
        <span aria-hidden>🔔</span> {t("chipReminder")}
      </p>
    </div>
  );
}

/** Decorative QR-like tile for small mock-ups (not scannable). */
function MiniQr({ className }: { className?: string }) {
  const cells = "1110111 1010101 1110111 0001000 1101011 0110110 1011101".split(" ");
  return (
    <svg aria-hidden viewBox="0 0 7 7" className={className} shapeRendering="crispEdges">
      <rect width="7" height="7" fill="#fff" />
      {cells.flatMap((row, y) => [...row].map((c, x) => (c === "1" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#2B1A14" /> : null)))}
    </svg>
  );
}

/** Marigold and rose petals drifting down behind the hero. Fixed positions: no randomness at build time. */
export function Petals() {
  const petals = [
    [6, 13, -4, "#F2A33A", 40],
    [18, 17, -11, "#E8B4B8", -30],
    [31, 15, -7, "#E8792B", 70],
    [47, 19, -2, "#F2A33A", -50],
    [58, 14, -13, "#E8B4B8", 30],
    [72, 18, -6, "#F2A33A", -20],
    [84, 16, -9, "#E8792B", 50],
    [93, 21, -15, "#E8B4B8", -40],
  ] as const;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {petals.map(([left, dur, delay, color, drift], i) => (
        <span
          key={i}
          className="petal"
          style={css({ left: `${left}%`, background: color, animationDuration: `${dur}s`, animationDelay: `${delay}s`, "--drift": `${drift}px` })}
        />
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Feature visuals                                                  */
/* ---------------------------------------------------------------- */

/** Three invite cards that fan out as they scroll into view. */
export function FannedCards() {
  const cards = [
    { src: "/templates/royal-red-gold.webp", x: "-42%", r: "-9deg", z: 1 },
    { src: "/templates/royal-palace.webp", x: "42%", r: "9deg", z: 1 },
    { src: "/templates/pastel-floral.webp", x: "0%", r: "0deg", z: 2 },
  ];
  return (
    <div aria-hidden className="fan relative mx-auto h-[380px] w-full max-w-md sm:h-[440px]">
      {cards.map((c) => (
        <div
          key={c.src}
          className="fan-card absolute top-4 left-1/2 -ml-[95px] h-[285px] w-[190px] overflow-hidden rounded-2xl shadow-xl ring-1 ring-ink/10 sm:-ml-[110px] sm:h-[330px] sm:w-[220px]"
          style={css({ "--x": c.x, "--r": c.r, zIndex: c.z })}
        >
          <Image src={c.src} alt="" fill sizes="220px" className="object-cover" />
        </div>
      ))}
    </div>
  );
}

/** A small live-looking dashboard: numbers count up and bars grow as it scrolls into view. Sample data. */
export async function MiniDashboard() {
  const t = await getTranslations("home.suite.dashboard.dash");
  const locale = await getLocale();
  const wedding = dashboard.functions.find((f) => f.id === "wedding")!;
  const delivered = dashboard.delivery.find((d) => d.id === "waDelivered")!;
  const max = Math.max(...dashboard.functions.map((f) => f.yes + f.no + f.pending));
  const tiles = [
    { label: t("invited"), value: dashboard.invited },
    { label: t("delivered"), value: delivered.count },
    { label: t("coming"), value: wedding.people },
  ];
  return (
    <div className="rounded-3xl border border-ink/10 bg-white p-5 shadow-xl shadow-maroon/10 sm:p-6">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">{t("title")}</p>
        <p className="rounded-full bg-cream px-2.5 py-1 text-[11px] font-semibold text-ink-soft">{t("sample")}</p>
      </div>
      <dl className="mt-4 grid grid-cols-3 gap-3">
        {tiles.map((tile) => (
          <div key={tile.label} className="rounded-2xl bg-cream px-3 py-3">
            <dt className="text-xs text-ink-soft">{tile.label}</dt>
            <dd className="count-up mt-1 text-2xl font-semibold tabular-nums" style={css({ "--to": tile.value })} />
          </div>
        ))}
      </dl>
      <ul className="mt-5 space-y-3" aria-label={t("byFunction")}>
        {dashboard.functions.map((f) => {
          const ev = demoWedding.events.find((e) => e.id === f.id);
          return (
            <li key={f.id} className="text-sm">
              <div className="flex justify-between">
                <span>{ev ? pick(ev.name, locale) : f.id}</span>
                <span className="text-ink-soft tabular-nums">{t("yesOf", { yes: f.yes, total: f.yes + f.no + f.pending })}</span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-maroon-tint">
                <div className="grow-bar h-full rounded-full bg-[#9E3A57]" style={{ width: `${(f.yes / max) * 100}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** A slow band of words in three scripts. Decorative; the text it stands for is given to screen readers. */
export function WordBand({ label }: { label: string }) {
  const words = ["आमंत्रण", "Invitation", "निमंत्रण", "शुभ विवाह", "Shubh Vivah", "स्वागत", "Welcome", "लग्नपत्रिका"];
  const row = (
    <ul className="flex shrink-0 items-center">
      {words.map((w) => (
        <li key={w} className="flex items-center px-6 font-serif text-4xl whitespace-nowrap sm:text-6xl">
          {w}
          <span aria-hidden className="ml-12 text-2xl text-gold">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee-wrap overflow-hidden border-y border-gold/40 bg-maroon py-6 text-white/90 sm:py-8">
      <p className="sr-only">{label}</p>
      <div aria-hidden className="marquee" style={css({ "--dur": "55s" })}>
        {row}
        {row}
      </div>
    </div>
  );
}

/** Every design drifting past; hover or focus pauses it. */
export async function DesignMarquee() {
  const locale = await getLocale();
  const t = await getTranslations("store");
  const templates = await getTemplates();
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 gap-5 pr-5" aria-hidden={hidden || undefined}>
      {templates.map((tpl) => {
        const name = localized(tpl.name, locale);
        return (
          <li key={tpl.slug} className="w-40 shrink-0 sm:w-48">
            <Link
              href={`/invites/${tpl.slug}`}
              tabIndex={hidden ? -1 : undefined}
              className="group block focus-visible:outline-offset-4"
            >
              <span className="relative block aspect-[2/3] overflow-hidden rounded-2xl shadow-md ring-1 ring-ink/10 transition-transform duration-500 group-hover:-translate-y-1.5">
                <Image src={tpl.poster} alt={hidden ? "" : t("posterAlt", { name })} fill sizes="192px" className="object-cover" />
              </span>
              <span className="mt-2 block text-center font-serif text-lg group-hover:text-maroon">{name}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
  return (
    <div className="marquee-wrap overflow-hidden py-4">
      <div className="marquee" style={css({ "--dur": "70s" })}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
