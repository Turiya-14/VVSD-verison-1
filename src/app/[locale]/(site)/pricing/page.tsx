import { getTranslations } from "next-intl/server";
import { PlanCards } from "@/components/PlanCards";
import { CtaBand } from "@/components/Sections";
import { TrackOnMount } from "@/components/TrackOnMount";
import { Container } from "@/components/ui";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { pageMetadata } from "@/lib/seo";
import { contentPackage, formatINR } from "@/lib/site";

export function generateMetadata() {
  return pageMetadata("pricing", "/pricing");
}

type Line = { title: string; body: string };

export default async function PricingPage() {
  const t = await getTranslations("pricing");

  const addons = t.raw("addons.items") as { name: string; body: string }[];
  const content = t.raw("content.items") as { name: string; body: string }[];
  const rules = t.raw("rules.items") as Line[];
  const promises = t.raw("guarantees.items") as Line[];

  return (
    <>
      <TrackOnMount event="pricing_view" />

      {/* The plans come first: no preamble */}
      <section className="relative overflow-hidden border-b border-gold/30 bg-cream">
        <Container className="pt-16 pb-20 sm:pt-24 sm:pb-28">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-serif text-[2.6rem] leading-[1.05] sm:text-6xl">{t("title")}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft sm:text-xl">{t("intro")}</p>
          </div>
          <h2 className="sr-only">{t("plansHeading")}</h2>
          <div className="mt-14 sm:mt-16">
            <PlanCards page="pricing" />
          </div>
          <p className="mt-10 text-center text-sm text-ink-soft">{t("note")}</p>
        </Container>
      </section>

      {/* Add-ons, set like a menu */}
      <section className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl">{t("addons.title")}</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-soft">{t("addons.intro")}</p>
            <WhatsAppButton page="pricing" location="addons" topic={t("addons.message")} variant="outline" className="mt-8">
              {t("addons.cta")}
            </WhatsAppButton>
          </div>
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {addons.map((a) => (
              <li key={a.name} className="py-6">
                <div className="flex items-baseline gap-3">
                  <h3 className="font-serif text-2xl">{a.name}</h3>
                  <span aria-hidden className="mb-1.5 min-w-6 flex-1 border-b-2 border-dotted border-gold/70" />
                  <span className="shrink-0 text-sm font-semibold text-maroon">{t("addons.askPrice")}</span>
                </div>
                <p className="mt-1.5 max-w-lg leading-relaxed text-ink-soft">{a.body}</p>
              </li>
            ))}
          </ul>
        </Container>
        <Container className="mt-14">
          <p className="rounded-2xl bg-rose-tint px-6 py-5 text-lg">
            <span className="font-semibold text-maroon">{t("plannersLabel")}</span> {t("planners")}
          </p>
        </Container>
      </section>

      {/* Wedding content creation, as a ticket */}
      <section className="border-y border-gold/30 bg-white py-20 sm:py-28">
        <Container>
          <div className="ticket mx-auto grid max-w-5xl rounded-3xl shadow-2xl shadow-maroon/20 lg:grid-cols-[1fr_300px]">
            <div className="on-maroon relative overflow-hidden rounded-t-3xl bg-maroon p-8 text-white sm:p-12 lg:rounded-l-3xl lg:rounded-tr-none">
              <svg aria-hidden className="absolute -top-20 -right-20 h-64 w-64 text-gold/20" viewBox="0 0 100 100" fill="none" stroke="currentColor">
                {[14, 24, 34, 44].map((r) => (
                  <circle key={r} cx="50" cy="50" r={r} strokeWidth="0.6" />
                ))}
              </svg>
              <p className="text-sm font-semibold tracking-[0.18em] text-gold-soft uppercase">{t("content.eyebrow")}</p>
              <h2 className="mt-3 max-w-lg font-serif text-3xl leading-tight sm:text-5xl">{t("content.title")}</h2>
              <p className="mt-4 text-white/85">{t("content.intro")}</p>
              <ul className="mt-9 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {content.map((c) => (
                  <li key={c.name} className="flex gap-3">
                    <span aria-hidden className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-gold" />
                    <span>
                      <span className="block font-semibold">{c.name}</span>
                      <span className="block text-sm text-white/70">{c.body}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="ticket-stub relative flex flex-col items-center justify-center rounded-b-3xl bg-[#F4E7C6] px-8 py-10 text-center text-maroon-deep lg:rounded-r-3xl lg:rounded-bl-none">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase">{t("content.priceLabel")}</p>
              <p className="mt-2 font-serif text-5xl">{formatINR(contentPackage.price)}</p>
              <p className="mt-2 text-sm text-maroon-deep/75">{t("content.stubNote")}</p>
              <WhatsAppButton page="pricing" location="content-package" topic={t("content.message")} className="mt-8">
                {t("content.cta")}
              </WhatsAppButton>
            </div>
          </div>
        </Container>
      </section>

      {/* Payment and promises */}
      <section className="bg-cream py-20 sm:py-28">
        <Container className="max-w-4xl">
          <h2 className="font-serif text-4xl sm:text-5xl">{t("termsTitle")}</h2>
          <figure className="mt-10">
            <div className="flex overflow-hidden rounded-full text-sm font-semibold sm:text-base">
              <div className="w-1/2 bg-maroon px-5 py-4 text-white">
                <span className="font-serif text-xl sm:text-2xl">50%</span> <span className="opacity-90">{t("rules.split.booking")}</span>
              </div>
              <div className="w-1/2 bg-gold-soft px-5 py-4 text-right text-maroon-deep">
                <span className="font-serif text-xl sm:text-2xl">50%</span> <span className="opacity-90">{t("rules.split.before")}</span>
              </div>
            </div>
          </figure>
          <dl className="mt-12 grid gap-x-14 gap-y-8 sm:grid-cols-2">
            {[...rules.slice(1), ...promises].map((r) => (
              <div key={r.title}>
                <dt className="font-serif text-xl">{r.title}</dt>
                <dd className="mt-1.5 leading-relaxed text-ink-soft">{r.body}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <CtaBand page="pricing" title={t("ctaTitle")} body={t("ctaBody")} />
    </>
  );
}
