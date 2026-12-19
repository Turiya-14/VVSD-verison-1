"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { track } from "@/lib/analytics";
import { cleanName } from "@/lib/demo";
import { localePath } from "@/lib/paths";
import { whatsappHref } from "@/lib/whatsapp";
import { buttonStyles, cx } from "./ui";
import { WhatsAppIcon } from "./WhatsAppButton";

type Props = {
  slug: string;
  /** English name, so the team recognises the design in WhatsApp. */
  templateName: string;
  displayName: string;
  hasDemo: boolean;
  poster: string;
  posterAlt: string;
  events: { id: string; label: string }[];
};

/**
 * Phone preview of the live demo plus one form that does two jobs:
 * "Show my names" reloads the preview with the names and date (URL only, nothing stored),
 * "Make it mine" opens WhatsApp with design, names, date, city and functions filled in.
 */
export function TemplateStudio({ slug, templateName, displayName, hasDemo, poster, posterAlt, events }: Props) {
  const t = useTranslations("templatePage");
  const tw = useTranslations("whatsapp");
  const locale = useLocale();
  const [bride, setBride] = useState("");
  const [groom, setGroom] = useState("");
  const [date, setDate] = useState("");
  const [city, setCity] = useState("");
  const [picked, setPicked] = useState<string[]>(events.map((e) => e.id));
  const [previewQuery, setPreviewQuery] = useState("");

  const demoPath = localePath(locale, `/demo/${slug}`);
  const query = () => {
    const q = new URLSearchParams();
    const b = cleanName(bride);
    const g = cleanName(groom);
    if (b) q.set("bride", b);
    if (g) q.set("groom", g);
    if (date) q.set("date", date);
    return q.toString();
  };
  const iframeSrc = `${demoPath}?embed=1${previewQuery ? `&${previewQuery}` : ""}`;
  const fullScreenHref = `${demoPath}${previewQuery ? `?${previewQuery}` : ""}`;

  const message = () => {
    const lines = [tw("greeting"), tw("template", { template: templateName, page: tw("pages.invites") }), t("waMakeItMine")];
    const b = cleanName(bride);
    const g = cleanName(groom);
    if (b || g) lines.push(t("waNames", { names: [b, g].filter(Boolean).join(" & ") }));
    if (date) lines.push(t("waDate", { date }));
    const c = cleanName(city);
    if (c) lines.push(t("waCity", { city: c }));
    if (picked.length) lines.push(t("waEvents", { events: events.filter((e) => picked.includes(e.id)).map((e) => e.label).join(", ") }));
    return lines.join("\n");
  };

  const field = "h-11 w-full rounded-lg border border-ink/15 bg-white px-3 text-[15px] text-ink focus:border-maroon";

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[320px_1fr] lg:gap-14">
      {/* Phone preview */}
      <div className="mx-auto w-[min(80vw,300px)] lg:sticky lg:top-24">
        <div className="relative aspect-[9/19] rounded-[2.6rem] border-[10px] border-ink bg-ink shadow-2xl shadow-maroon/20">
          <div className="absolute top-2 left-1/2 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-ink" />
          <div className="relative h-full w-full overflow-hidden rounded-[1.9rem] bg-cream">
            {hasDemo ? (
              <iframe
                key={iframeSrc}
                src={iframeSrc}
                title={t("previewTitle", { name: displayName })}
                loading="lazy"
                className="h-full w-full"
              />
            ) : (
              <Image src={poster} alt={posterAlt} fill sizes="300px" className="object-cover" />
            )}
          </div>
        </div>
        <p className="mt-4 text-center text-sm text-ink-soft">{hasDemo ? t("previewHint") : t("noDemoYet")}</p>
        {hasDemo && (
          <p className="mt-2 text-center">
            <a
              href={fullScreenHref}
              target="_blank"
              rel="noopener"
              onClick={() => track("demo_open", { template: slug, location: "template-fullscreen" })}
              className="font-semibold text-maroon underline underline-offset-4"
            >
              {t("openFullScreen")}
            </a>
          </p>
        )}
      </div>

      {/* Personalise */}
      <form
        className="rounded-2xl border border-ink/10 bg-white p-5 shadow-sm sm:p-7"
        onSubmit={(e) => {
          e.preventDefault();
          setPreviewQuery(query());
        }}
      >
        <h2 className="font-serif text-2xl font-semibold">{t("formTitle")}</h2>
        <p className="mt-1 text-ink-soft">{hasDemo ? t("formIntro") : t("formIntroNoDemo")}</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-ink-soft">
            {t("bride")}
            <input className={cx(field, "mt-1.5")} value={bride} onChange={(e) => setBride(e.target.value)} maxLength={30} autoComplete="off" />
          </label>
          <label className="text-sm font-medium text-ink-soft">
            {t("groom")}
            <input className={cx(field, "mt-1.5")} value={groom} onChange={(e) => setGroom(e.target.value)} maxLength={30} autoComplete="off" />
          </label>
          <label className="text-sm font-medium text-ink-soft">
            {t("date")}
            <input type="date" className={cx(field, "mt-1.5")} value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          <label className="text-sm font-medium text-ink-soft">
            {t("city")}
            <input className={cx(field, "mt-1.5")} value={city} onChange={(e) => setCity(e.target.value)} maxLength={40} autoComplete="address-level2" />
          </label>
        </div>

        <fieldset className="mt-5">
          <legend className="text-sm font-medium text-ink-soft">{t("functions")}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {events.map((ev) => {
              const on = picked.includes(ev.id);
              return (
                <label
                  key={ev.id}
                  className={cx(
                    "cursor-pointer rounded-full border px-3.5 py-1.5 text-sm transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-maroon",
                    on ? "border-maroon bg-maroon-tint text-maroon" : "border-ink/15 text-ink-soft",
                  )}
                >
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={on}
                    onChange={() => setPicked((p) => (on ? p.filter((x) => x !== ev.id) : [...p, ev.id]))}
                  />
                  {ev.label}
                </label>
              );
            })}
          </div>
        </fieldset>

        <p className="mt-5 text-xs text-ink-soft">{t("privacyNote")}</p>

        <div className="mt-5 flex flex-wrap gap-3">
          {hasDemo && (
            <button type="submit" className={buttonStyles.secondary}>
              {t("showNames")}
            </button>
          )}
          <a
            href={whatsappHref(message())}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonStyles.whatsapp}
            onClick={() => track("whatsapp_click", { page: "invites", template: templateName, location: "make-it-mine" })}
          >
            <WhatsAppIcon />
            {t("makeItMine")}
          </a>
        </div>
      </form>
    </div>
  );
}
