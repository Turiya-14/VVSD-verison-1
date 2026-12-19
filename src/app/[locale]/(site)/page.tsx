import media from "@content/media.json";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import type { CSSProperties, ReactNode } from "react";
import { DemoLink } from "@/components/DemoLink";
import { DemoStrip } from "@/components/DemoStrip";
import { DesignMarquee, FannedCards, HeroChat, MiniDashboard, Petals, WordBand } from "@/components/home/HomeVisuals";
import { Icon } from "@/components/icons";
import { VideoOnTap, VoiceSample } from "@/components/Media";
import { PlanCards } from "@/components/PlanCards";
import { CtaBand, Faq } from "@/components/Sections";
import { ButtonLink, CheckIcon, Container, cx, Eyebrow, GoldDivider, JsonLd, SectionHeading } from "@/components/ui";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Link } from "@/i18n/navigation";
import { demoWedding, pick } from "@/lib/demo";
import { trialStacks } from "@/lib/fonts-trial";
import { localBusinessJsonLd, pageMetadata } from "@/lib/seo";

export function generateMetadata() {
  return pageMetadata("home", "/");
}

type Item = { title: string; body: string };

/** Each function's card colours, like the printed cards families already know. */
const ritualCards: { bg: string; ink: string; accent: string; tilt: number }[] = [
  { bg: "#F2C14E", ink: "#4A2E00", accent: "#A86B00", tilt: -4 }, // Haldi: turmeric
  { bg: "#2F5D3A", ink: "#F5E6B8", accent: "#D9B45A", tilt: 3 }, // Mehendi: henna green
  { bg: "#B8235A", ink: "#FFF1F5", accent: "#F2B33D", tilt: -2 }, // Sangeet: rani pink
  { bg: "#7A1836", ink: "#F6E7C6", accent: "#D9B45A", tilt: 4 }, // Pheras: maroon and gold
  { bg: "#F6EFE4", ink: "#3E0B17", accent: "#B08A3E", tilt: -3 }, // Reception: ivory
];

export default async function Home() {
  const t = await getTranslations("home");
  const tMeta = await getTranslations("meta");
  const locale = await getLocale();
  const couple = `${pick(demoWedding.bride, locale)} & ${pick(demoWedding.groom, locale)}`;

  return (
    <>
      <JsonLd data={localBusinessJsonLd(tMeta("home.description"))} />
      {/* Font trial: Bodoni Moda + Manrope (and Tiro / Noto for Devanagari) across this page, header and footer included. */}
      <style>{`:root:has(.type-trial){--font-serif:${trialStacks.serif};--font-sans:${trialStacks.sans}}:root:has(.type-trial) :is(:lang(mr),:lang(hi)):is(h1,h2,h3,p){line-height:1.5}`}</style>
      <span hidden className="type-trial" />

      {/* Hero: the product explains itself in a chat */}
      <section className="relative overflow-hidden bg-cream">
        <div aria-hidden className="hero-glow -top-32 -left-24 h-96 w-96 bg-rose" />
        <div aria-hidden className="hero-glow g2 top-40 right-0 h-80 w-80 bg-gold-soft" />
        <Petals />
        <Container className="relative grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <div>
            <p lang="mr" className="font-serif text-2xl font-medium text-maroon sm:text-3xl">
              {t("hero.script")}
            </p>
            <p className="mt-4 text-sm font-semibold tracking-[0.25em] text-ink-soft uppercase">{t("hero.brand")}</p>
            <h1 className="mt-2 font-serif text-[2.7rem] leading-[1.05] sm:text-6xl lg:text-7xl">{t("hero.title")}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">{t("hero.lead")}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#demos" className="inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-3 text-lg font-semibold text-white transition-colors hover:bg-maroon-deep">
                {t("hero.ctaPrimary")}
                <span aria-hidden>↓</span>
              </a>
              <WhatsAppButton page="home" location="hero" variant="outline" className="text-lg">
                {t("hero.ctaSecondary")}
              </WhatsAppButton>
            </div>
          </div>
          <div className="pb-8">
            <HeroChat />
          </div>
        </Container>
      </section>

      {/* The problem, said once, plainly */}
      <section className="py-24 sm:py-32">
        <Container className="max-w-4xl">
          <p data-reveal className="font-serif text-[1.9rem] leading-snug text-ink sm:text-4xl lg:text-5xl lg:leading-[1.15]">
            {t.rich("problem.statement", { em: (chunks) => <span className="text-maroon italic">{chunks}</span> })}
          </p>
          <p data-reveal className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
            {t("problem.answer")}
          </p>
        </Container>
      </section>

      {/* The suite, one capability at a time */}
      <section className="border-t border-gold/30 bg-white pt-20 pb-24 sm:pt-28">
        <Container>
          <SectionHeading title={t("suite.title")} intro={t("suite.intro")} />

          <Feature
            eyebrow={t("suite.dispatch.eyebrow")}
            title={t("suite.dispatch.title")}
            body={t("suite.dispatch.body")}
            points={t.raw("suite.dispatch.points") as string[]}
            action={
              <ButtonLink href="/invites" variant="secondary">
                {t("suite.dispatch.cta")}
              </ButtonLink>
            }
            visual={<FannedCards />}
          />

          <Feature
            flip
            eyebrow={t("suite.microsite.eyebrow")}
            title={t("suite.microsite.title")}
            body={t("suite.microsite.body")}
            points={t.raw("suite.microsite.points") as string[]}
            action={
              <DemoLink slug="royal-palace" location="home-microsite" className="inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-3 font-semibold text-white hover:bg-maroon-deep">
                {t("suite.microsite.cta")} <span aria-hidden>→</span>
              </DemoLink>
            }
            visual={
              <DemoLink slug="royal-palace" location="home-microsite-phone" className="group mx-auto block w-[min(70vw,270px)]">
                <span className="relative block aspect-[9/18.5] rounded-[2.4rem] border-[9px] border-ink bg-ink shadow-2xl shadow-maroon/25 transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-1">
                  <span className="absolute top-2 left-1/2 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-ink" />
                  <span className="relative block h-full w-full overflow-hidden rounded-[1.8rem]">
                    <Image src="/templates/royal-palace.webp" alt="" fill sizes="270px" className="object-cover" />
                    <span className="absolute inset-x-4 bottom-6 rounded-full bg-white/95 py-2 text-center text-sm font-semibold text-maroon shadow-lg">
                      {t("suite.microsite.tap")}
                    </span>
                  </span>
                </span>
              </DemoLink>
            }
          />

          {/* AI voice: the signature feature */}
          <div className="mt-24 grid items-center gap-12 lg:grid-cols-2">
            <div data-reveal>
              <Eyebrow>{t("suite.voice.eyebrow")}</Eyebrow>
              <h3 className="font-serif text-3xl sm:text-4xl">{t("suite.voice.title")}</h3>
              <blockquote className="mt-6 rounded-t-[999px] rounded-b-3xl bg-rose-tint px-8 pt-14 pb-8 text-center font-serif text-xl leading-relaxed text-maroon italic">
                <span aria-hidden className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-[#B8235A] text-white not-italic">
                  <Icon name="mic" />
                </span>
                {t("suite.voice.quote")}
              </blockquote>
            </div>
            <div>
              <ul className="space-y-5">
                {(t.raw("suite.voice.points") as Item[]).map((p) => (
                  <li key={p.title} data-reveal className="flex gap-3">
                    <CheckIcon className="mt-1 text-maroon" />
                    <div>
                      <h4 className="font-serif text-xl">{p.title}</h4>
                      <p className="text-ink-soft">{p.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <VoiceSample tracks={media.voice} page="home" />
              </div>
            </div>
          </div>

          <Feature
            eyebrow={t("suite.dashboard.eyebrow")}
            title={t("suite.dashboard.title")}
            body={t("suite.dashboard.body")}
            points={t.raw("suite.dashboard.points") as string[]}
            action={
              <ButtonLink href="/dashboard-demo" variant="secondary">
                {t("suite.dashboard.cta")}
              </ButtonLink>
            }
            visual={<MiniDashboard />}
          />

          <Feature
            flip
            eyebrow={t("suite.videos.eyebrow")}
            title={t("suite.videos.title")}
            body={t("suite.videos.body")}
            points={t.raw("suite.videos.points") as string[]}
            action={
              <ButtonLink href="/cinematic-videos" variant="secondary">
                {t("suite.videos.cta")}
              </ButtonLink>
            }
            visual={
              <div className="relative mx-auto aspect-[4/5] w-full max-w-sm">
                {/* Rotated backdrop stays inside the column so it never widens the page on phones. */}
                <div aria-hidden className="absolute inset-0 rotate-3 rounded-[2rem] bg-gold-soft/60 sm:-inset-3" />
                <div className="relative h-full">
                  <VideoOnTap src={media.showreel.src} poster={media.showreel.poster} title={t("suite.videos.videoTitle")} id="home-showreel" className="rounded-[1.6rem]" />
                </div>
              </div>
            }
          />
        </Container>
      </section>

      {/* Every ritual, its own invitation: shown as the cards themselves */}
      <section className="on-maroon relative overflow-hidden bg-[#3E0B17] pt-20 pb-16 text-white sm:pt-28">
        <Container>
          <h2 className="max-w-2xl font-serif text-4xl sm:text-5xl">{t("rituals.title")}</h2>
          <p className="mt-4 max-w-xl text-lg text-white/75">{t("rituals.note")}</p>
        </Container>
        <ul className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pt-4 pb-10 sm:px-8 xl:justify-center xl:overflow-visible">
          {(t.raw("rituals.items") as Item[]).map((r, i) => {
            const c = ritualCards[i];
            return (
              <li key={r.title} className="ritual w-52 shrink-0 snap-center sm:w-56">
                <div
                  className="ritual-card relative aspect-[5/7] rounded-lg p-2.5 shadow-2xl shadow-black/40"
                  style={{ background: c.bg, color: c.ink, "--tilt": `${c.tilt}deg` } as CSSProperties}
                >
                  <div className="flex h-full flex-col items-center justify-center rounded border px-3 text-center" style={{ borderColor: c.accent }}>
                    <Motif color={c.accent} />
                    <p className="mt-4 text-[11px] font-semibold tracking-[0.2em] uppercase opacity-80">{couple}</p>
                    <p className="mt-2 font-serif text-sm italic opacity-80">{t("rituals.inviteLine")}</p>
                    <h3 className="mt-1 font-serif text-4xl" style={{ color: c.ink }}>
                      {r.title}
                    </h3>
                    <span aria-hidden className="mt-4 h-px w-16" style={{ background: c.accent }} />
                  </div>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-white/75">{r.body}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <WordBand label={t("languagesLabel")} />

      {/* Live demos and examples */}
      <section id="demos" className="scroll-mt-20 bg-cream py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow={t("demos.eyebrow")} title={t("demos.title")} intro={t("demos.intro")} />
          <DemoStrip location="home" />
          <div className="mt-20 flex flex-wrap items-end justify-between gap-6">
            <SectionHeading title={t("demos.galleryTitle")} intro={t("demos.galleryIntro")} />
            <ButtonLink href="/invites" className="mb-10">
              {t("demos.galleryCta")}
            </ButtonLink>
          </div>
        </Container>
        <DesignMarquee />
      </section>

      {/* Questions */}
      <section className="py-20 sm:py-24">
        <Container className="max-w-3xl">
          <GoldDivider className="mb-8" />
          <SectionHeading title={t("faq.title")} center />
          <Faq items={t.raw("faq.items") as { q: string; a: string }[]} />
          <p className="mt-8 text-center">
            <Link href="/how-it-works" className="font-semibold text-maroon underline underline-offset-4">
              {t("faq.howLink")}
            </Link>
          </p>
        </Container>
      </section>

      {/* Pricing, last */}
      <section className="border-t border-gold/30 bg-cream py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow={t("pricing.eyebrow")} title={t("pricing.title")} intro={t("pricing.intro")} center />
          <div className="mt-6">
            <PlanCards page="home" />
          </div>
          <p className="mt-10 text-center">
            <Link href="/pricing" className="font-semibold text-maroon underline underline-offset-4">
              {t("pricing.cta")}
            </Link>
          </p>
        </Container>
      </section>

      <CtaBand page="home" title={t("closing.title")} titleLang="mr" body={t("closing.body")} />
    </>
  );
}

/** One capability: text on one side, a live-looking visual on the other. */
function Feature({
  eyebrow,
  title,
  body,
  points,
  action,
  visual,
  flip,
}: {
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  action?: ReactNode;
  visual: ReactNode;
  flip?: boolean;
}) {
  return (
    <div className="mt-24 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <div className={cx(flip && "lg:order-2")} data-reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h3 className="font-serif text-3xl leading-tight sm:text-4xl">{title}</h3>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">{body}</p>
        <ul className="mt-6 space-y-3">
          {points.map((p) => (
            <li key={p} className="flex gap-3">
              <CheckIcon className="mt-0.5 text-maroon" />
              {p}
            </li>
          ))}
        </ul>
        {action && <div className="mt-8">{action}</div>}
      </div>
      <div className={cx(flip && "lg:order-1")}>{visual}</div>
    </div>
  );
}

/** A small mandala printed at the top of each sample card. */
function Motif({ color }: { color: string }) {
  return (
    <svg aria-hidden viewBox="0 0 60 60" className="h-12 w-12" fill="none" stroke={color} strokeWidth="1.2">
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse key={i} cx="30" cy="17" rx="4.5" ry="11" transform={`rotate(${i * 45} 30 30)`} />
      ))}
      <circle cx="30" cy="30" r="5" fill={color} stroke="none" />
      <circle cx="30" cy="30" r="27" strokeDasharray="1.5 3" />
    </svg>
  );
}
