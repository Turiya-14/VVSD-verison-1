import { Cormorant_Garamond, Great_Vibes } from "next/font/google";
import { getLocale, getTranslations } from "next-intl/server";
import QRCode from "qrcode";
import { demoWedding, type DemoStyle, pick } from "@/lib/demo";
import { bodoni, manrope, notoDevanagari, tiroMarathi } from "@/lib/fonts-trial";
import { localePath } from "@/lib/paths";
import { site } from "@/lib/site";
import { localized } from "@/lib/template-types";
import { getTemplates } from "@/lib/templates";
import {
  AudioProvider,
  BrideName,
  Countdown,
  EventList,
  GroomName,
  IntroOverlay,
  MadeByLink,
  MusicToggle,
  RsvpForm,
} from "./DemoClient";
import { themes } from "./themes";
import "./demo.css";

// Invite typography, loaded only on demo pages: an engraved-style serif for names and a script for accents.
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const greatVibes = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-great-vibes", display: "swap" });

/** A complete mobile invite microsite for one template style, filled with the demo wedding. */
export async function DemoInvite({ style }: { style: DemoStyle }) {
  const theme = themes[style];
  const locale = await getLocale();
  const t = await getTranslations("demo");
  const template = (await getTemplates()).find((tpl) => tpl.slug === style);
  const w = demoWedding;

  const labels = {
    invocation: pick(w.invocation, locale),
    shubhVivah: t("shubhVivah"),
    place: pick(w.brideFamily.place, locale),
  };

  // Real invites put the family's UPI ID here. The demo QR only links back to this design.
  const qrSvg = await QRCode.toString(site.url + localePath(locale, `/invites/${style}`), {
    type: "svg",
    margin: 1,
    color: { dark: theme.qrDark, light: "#ffffff" },
  });

  const sectionTitle = "font-serif text-3xl font-semibold";

  return (
    <AudioProvider>
      <div
        className={`demo ${cormorant.variable} ${greatVibes.variable} ${
          // Font trial on one demo first: Bodoni Moda names (no Great Vibes), Manrope details.
          style === "royal-red-gold" ? `type-trial ${bodoni.variable} ${manrope.variable} ${tiroMarathi.variable} ${notoDevanagari.variable}` : ""
        }`}
        style={theme.vars}
      >
        <IntroOverlay kind={theme.intro.kind} durationMs={theme.intro.ms} template={style}>
          {theme.intro.art(labels)}
        </IntroOverlay>

        <div className="demo-col">
          <div className="demo-bar sticky top-0 z-40 flex items-center justify-between gap-2 px-3 py-2">
            <p className="rounded-full border border-[var(--d-line)] px-2.5 py-1 text-[11px] font-semibold">{t("badge")}</p>
            <MusicToggle className="grid h-9 w-9 place-items-center rounded-full border border-[var(--d-line)]" />
          </div>

          <theme.Hero {...labels} />

          {/* Invitation and families */}
          <section className="px-8 py-16 text-center">
            {theme.divider}
            <p className="mt-6 text-lg leading-relaxed">{pick(w.invitation, locale)}</p>
            <div className="mt-10 space-y-3">
              <p className="font-serif text-3xl font-semibold">
                <BrideName />
              </p>
              <p className="text-sm leading-relaxed opacity-85">
                {t("brideOf", { parents: pick(w.brideFamily.parents, locale), place: pick(w.brideFamily.place, locale) })}
              </p>
              <p className="py-2 font-serif text-3xl text-[var(--d-accent-text)]">&amp;</p>
              <p className="font-serif text-3xl font-semibold">
                <GroomName />
              </p>
              <p className="text-sm leading-relaxed opacity-85">
                {t("groomOf", { parents: pick(w.groomFamily.parents, locale), place: pick(w.groomFamily.place, locale) })}
              </p>
            </div>
          </section>

          {/* Countdown */}
          <section className="bg-[var(--d-surface)] px-6 py-14 text-center">
            <h2 className={sectionTitle}>{t("countdownTitle")}</h2>
            <div className="mt-6">
              <Countdown
                cellClassName="rounded-xl border border-[var(--d-line)] bg-[var(--d-bg)] px-1 py-3"
                numberClassName="block font-serif text-3xl font-semibold tabular-nums"
              />
            </div>
          </section>

          {/* Events */}
          <section className="px-6 py-16 text-center">
            <h2 className={sectionTitle}>{t("eventsTitle")}</h2>
            <div className="mt-3 mb-8">{theme.divider}</div>
            <EventList
              cardClassName="d-card"
              titleClassName="font-serif text-2xl font-semibold text-[var(--d-accent-text)]"
              buttonClassName="d-btn"
            />
          </section>

          {/* RSVP */}
          <section className="bg-[var(--d-surface)] px-6 py-16 text-center">
            <h2 className={sectionTitle}>{t("rsvpTitle")}</h2>
            <p className="mt-2 mb-8 opacity-85">{t("rsvpIntro")}</p>
            <div className="d-card bg-[var(--d-bg)]">
              <RsvpForm inputClassName="d-field" buttonClassName="d-btn" />
            </div>
          </section>

          {/* Shagun */}
          <section className="px-8 py-16 text-center">
            <h2 className={sectionTitle}>{t("shagunTitle")}</h2>
            <p className="mt-3 leading-relaxed opacity-90">{t("shagunBody")}</p>
            <div
              className="mx-auto mt-6 w-44 rounded-2xl bg-white p-3 shadow-sm [&_svg]:h-auto [&_svg]:w-full"
              role="img"
              aria-label={t("shagunQrLabel")}
              dangerouslySetInnerHTML={{ __html: qrSvg }}
            />
            <p className="mx-auto mt-4 max-w-xs text-xs leading-relaxed opacity-80">{t("shagunDemo")}</p>
          </section>

          {/* Made by */}
          <footer className="border-t border-[var(--d-line)] px-6 py-10 text-center text-sm">
            {theme.divider}
            <p className="mt-4 opacity-85">{t("examplesNote")}</p>
            <p className="mt-4 font-semibold">{t("madeBy")}</p>
            <MadeByLink slug={style} className="d-btn">
              {t("getThisDesign", { name: template ? localized(template.name, locale) : style })}
            </MadeByLink>
          </footer>
        </div>
      </div>
    </AudioProvider>
  );
}
