import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Container, cx } from "./ui";
import { WhatsAppButton, type PageKey } from "./WhatsAppButton";

/** Accordion that works without JavaScript. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-white">
      {items.map((item) => (
        <details key={item.q} className="group px-5 sm:px-7">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
            {item.q}
            <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-maroon/30 text-maroon transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="-mt-1 pb-6 leading-relaxed text-ink-soft">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Closing band on every page: the page ends in a WhatsApp chat. */
export function CtaBand({ page, title, titleLang, body }: { page: PageKey; title?: string; titleLang?: string; body?: string }) {
  const t = useTranslations("ctaBand");
  return (
    <section className="on-maroon relative overflow-hidden bg-maroon py-16 text-white sm:py-20">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gold/70" />
      <svg aria-hidden className="absolute -top-10 -right-10 h-64 w-64 text-gold/15" viewBox="0 0 100 100" fill="none" stroke="currentColor">
        {[10, 20, 30, 40, 48].map((r) => (
          <circle key={r} cx="50" cy="50" r={r} strokeWidth="0.6" />
        ))}
      </svg>
      <Container className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 lang={titleLang} className="font-serif text-3xl font-semibold sm:text-4xl">
            {title ?? t("title")}
          </h2>
          <p className="mt-3 text-lg text-white/85">{body ?? t("body")}</p>
        </div>
        <WhatsAppButton page={page} location="cta-band" className="shrink-0 text-lg">
          {t("button")}
        </WhatsAppButton>
      </Container>
    </section>
  );
}

/**
 * Page header: a large title and a plain-spoken intro, with room below for links (children)
 * and beside for a visual (aside). No eyebrow labels, no slide-style ornaments.
 */
export function PageHero({
  title,
  intro,
  children,
  aside,
  tone = "light",
}: {
  title: string;
  intro: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <section className={cx("relative overflow-hidden border-b", dark ? "on-maroon border-gold/30 bg-[#2A0A12] text-white" : "border-gold/30 bg-cream")}>
      <Container className={cx("relative py-16 sm:py-24", !!aside && "grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16")}>
        <div>
          <h1 className="max-w-3xl font-serif text-[2.6rem] leading-[1.05] sm:text-6xl">{title}</h1>
          <div className={cx("mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl", dark ? "text-white/80" : "text-ink-soft")}>{intro}</div>
          {children}
        </div>
        {aside}
      </Container>
    </section>
  );
}
