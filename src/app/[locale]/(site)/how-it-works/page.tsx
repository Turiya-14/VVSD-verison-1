import media from "@content/media.json";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { guestScreens } from "@/components/how/GuestScreens";
import { JourneyScroller } from "@/components/how/JourneyScroller";
import { VoiceSample } from "@/components/Media";
import { CtaBand } from "@/components/Sections";
import { Container, cx } from "@/components/ui";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/seo";

export function generateMetadata() {
  return pageMetadata("howItWorks", "/how-it-works");
}

type Stage = { title: string; guest: string; host: string };
type FamilyStep = { title: string; body: string; from: "family" | "us"; message: string; attachment?: string };

export default async function HowItWorksPage() {
  const t = await getTranslations("how");
  const family = t.raw("family.items") as FamilyStep[];
  const journey = t.raw("journey.items") as Stage[];
  const channels = t.raw("channels.items") as { title: string; body: string }[];
  const needs = t.raw("needs.items") as string[];
  const screens = await guestScreens();

  const jump = [
    { id: "your-part", label: t("jump.family") },
    { id: "guests", label: t("jump.journey") },
    { id: "channels", label: t("jump.channels") },
    { id: "send", label: t("jump.needs") },
  ];
  const checklistMessage = `${t("needs.messageIntro")}\n${needs.map((n) => `• ${n}: `).join("\n")}`;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-gold/30 bg-cream">
        <Container className="py-16 sm:py-24">
          <h1 className="max-w-3xl font-serif text-[2.6rem] leading-[1.05] sm:text-6xl">{t("title")}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">{t("intro")}</p>
          <nav aria-label={t("jump.label")} className="mt-10 flex flex-wrap gap-2">
            {jump.map((j) => (
              <a key={j.id} href={`#${j.id}`} className="rounded-full border border-maroon/25 bg-white/70 px-4 py-2 text-sm font-semibold text-maroon transition-colors hover:border-maroon hover:bg-white">
                {j.label}
              </a>
            ))}
          </nav>
        </Container>
      </section>

      {/* Your part, told as the WhatsApp conversation it really is */}
      <section id="your-part" className="scroll-mt-20 py-20 sm:py-28">
        <Container>
          <h2 className="max-w-2xl font-serif text-4xl sm:text-5xl">{t("family.title")}</h2>
          <p className="mt-4 max-w-2xl text-lg text-ink-soft">{t("family.intro")}</p>
          <ol className="mt-14">
            {family.map((s, i) => {
              const last = i === family.length - 1;
              return (
                <li key={s.title} className="grid lg:grid-cols-[1fr_minmax(0,440px)] lg:gap-x-16">
                  <div className="pt-2 pb-6 lg:py-10" data-reveal>
                    <p className="text-sm font-semibold text-maroon">{t("family.stepLabel", { n: i + 1 })}</p>
                    <h3 className="mt-1 font-serif text-2xl sm:text-3xl">{s.title}</h3>
                    <p className="mt-3 max-w-lg leading-relaxed text-ink-soft">{s.body}</p>
                  </div>
                  <div
                    className={cx(
                      "mb-10 flex flex-col rounded-3xl bg-[#F1E9DF] px-4 py-6 sm:px-6 lg:mb-0 lg:rounded-none lg:py-10",
                      i === 0 && "lg:rounded-t-3xl",
                      last && "lg:rounded-b-3xl",
                    )}
                  >
                    {i === 0 && <p className="mb-4 self-center rounded-full bg-white/70 px-3 py-1 text-[11px] font-semibold text-ink-soft">{t("family.example")}</p>}
                    <div
                      className={cx(
                        "max-w-[85%] rounded-2xl px-4 py-3 text-[15px] leading-snug shadow-sm",
                        s.from === "family" ? "self-end rounded-br-sm bg-[#E3F1D5]" : "self-start rounded-tl-sm bg-white",
                      )}
                    >
                      {s.from === "us" && <p className="mb-1 text-xs font-semibold text-maroon">Vivah Sandesh</p>}
                      {s.attachment === "design" && (
                        <div className="relative mb-2 aspect-[4/3] overflow-hidden rounded-xl">
                          <Image src="/templates/royal-red-gold.webp" alt="" fill sizes="360px" className="object-cover object-[50%_35%]" />
                        </div>
                      )}
                      {s.attachment === "sheet" && (
                        <div className="mb-2 flex items-center gap-3 rounded-xl bg-white/80 p-2.5">
                          <span className="grid h-10 w-9 place-items-center rounded-md bg-[#1D6F42] text-[10px] font-bold text-white">XLS</span>
                          <span className="text-sm">
                            <span className="block font-semibold">{t("family.sheetName")}</span>
                            <span className="block text-xs text-ink-soft">{t("family.sheetMeta")}</span>
                          </span>
                        </div>
                      )}
                      {s.message}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* What each guest sees: a phone that follows the reader */}
      <section id="guests" className="scroll-mt-20 border-y border-gold/30 bg-white py-20 sm:py-28">
        <Container>
          <h2 className="max-w-2xl font-serif text-4xl sm:text-5xl">{t("journey.title")}</h2>
          <p className="mt-4 max-w-2xl text-lg text-ink-soft">{t("journey.intro")}</p>
          <div className="mt-14 lg:mt-4">
            <JourneyScroller steps={journey} screens={screens} hostLabel={t("journey.hostLabel")} />
          </div>
          <p className="mt-14 max-w-2xl text-ink-soft">
            {t("journey.dashboardNote")}{" "}
            <Link href="/pricing" className="font-semibold text-maroon underline underline-offset-4">
              {t("journey.comparePlans")}
            </Link>
            {" · "}
            <Link href="/dashboard-demo" className="font-semibold text-maroon underline underline-offset-4">
              {t("journey.dashboardCta")}
            </Link>
          </p>
        </Container>
      </section>

      {/* Channels, said plainly */}
      <section id="channels" className="scroll-mt-20 py-20 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div>
            <h2 className="font-serif text-4xl leading-tight sm:text-5xl">{t("channels.title")}</h2>
            <p className="mt-4 max-w-xl text-lg text-ink-soft">{t("channels.intro")}</p>
            <dl className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
              {channels.map((c) => (
                <div key={c.title} className="grid gap-1 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="font-serif text-xl text-maroon">{c.title}</dt>
                  <dd className="leading-relaxed text-ink-soft">{c.body}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:sticky lg:top-28">
            <h3 className="mb-4 font-serif text-2xl">{t("channels.voiceTitle")}</h3>
            <VoiceSample tracks={media.voice} page="howItWorks" />
          </div>
        </Container>
      </section>

      {/* What to send us: a checklist to fill in on WhatsApp */}
      <section id="send" className="scroll-mt-20 border-t border-gold/30 bg-cream py-20 sm:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl">{t("needs.title")}</h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink-soft">{t("needs.intro")}</p>
            <p className="mt-8 max-w-lg text-sm leading-relaxed text-ink-soft">{t("needs.privacy")}</p>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <span aria-hidden className="absolute -top-3 left-1/2 z-10 h-7 w-28 -translate-x-1/2 -rotate-2 bg-gold-soft/80 shadow-sm" />
            <div
              className="rotate-1 rounded-sm bg-[#FFFDF7] px-7 pt-10 pb-8 shadow-xl shadow-ink/10"
              style={{ backgroundImage: "repeating-linear-gradient(transparent 0 35px, rgba(140,29,64,0.12) 35px 36px)" }}
            >
              <p className="font-serif text-2xl text-maroon italic">{t("needs.noteTitle")}</p>
              <ul className="mt-4 space-y-[0.85rem]">
                {needs.map((n) => (
                  <li key={n} className="flex gap-3 leading-snug">
                    <span aria-hidden className="mt-0.5 h-4 w-4 shrink-0 rounded-sm border-2 border-maroon/50" />
                    {n}
                  </li>
                ))}
              </ul>
              <WhatsAppButton page="howItWorks" location="needs" topic={checklistMessage} className="mt-8 w-full">
                {t("needs.cta")}
              </WhatsAppButton>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand page="howItWorks" />
    </>
  );
}
