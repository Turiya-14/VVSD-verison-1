import media from "@content/media.json";
import { getTranslations } from "next-intl/server";
import { VideoOnTap } from "@/components/Media";
import { CtaBand, PageHero } from "@/components/Sections";
import { Container } from "@/components/ui";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { pageMetadata } from "@/lib/seo";

export function generateMetadata() {
  return pageMetadata("cinematicVideos", "/cinematic-videos");
}

/** The row of sprocket holes along a strip of film. */
function Sprockets() {
  return (
    <div
      aria-hidden
      className="h-3.5"
      style={{ backgroundImage: "linear-gradient(90deg, rgba(246,239,228,0.7) 0 16px, transparent 16px)", backgroundSize: "32px 100%" }}
    />
  );
}

export default async function CinematicVideosPage() {
  const t = await getTranslations("videos");
  const needs = t.raw("needs.items") as string[];
  const prices = t.raw("prices.items") as { name: string; price: string; body: string }[];

  return (
    <>
      <PageHero
        tone="dark"
        title={t("title")}
        intro={t("intro")}
        aside={
          <div>
            <div className="aspect-video overflow-hidden rounded-2xl shadow-2xl shadow-black/50 ring-1 ring-gold/30">
              <VideoOnTap src={media.showreel.src} poster={media.showreel.poster} title={t("showreel")} id="showreel" />
            </div>
            <p className="mt-3 text-sm text-white/70">
              <span className="font-semibold text-gold-soft">{t("showreel")}.</span> {t("showreelBody")}
            </p>
          </div>
        }
      >
        <WhatsAppButton page="other" location="videos-hero" topic={t("bookMessage")} className="mt-9 text-lg">
          {t("book")}
        </WhatsAppButton>
      </PageHero>

      {/* The three styles, on a strip of film */}
      <section className="on-maroon bg-[#1A0A0E] py-20 text-white sm:py-28">
        <Container>
          <h2 className="max-w-2xl font-serif text-4xl sm:text-5xl">{t("styles.title")}</h2>
          <p className="mt-4 max-w-xl text-lg text-white/75">{t("styles.intro")}</p>
        </Container>
        <div className="mt-12 bg-black/60 py-3">
          <Sprockets />
          <ul className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 py-4 sm:px-8 lg:justify-center">
            {media.videoStyles.map((v) => (
              <li key={v.id} className="w-[min(64vw,250px)] shrink-0 snap-center">
                <div className="aspect-[9/16] overflow-hidden rounded-md">
                  <VideoOnTap src={v.src} poster={v.poster} title={t(`styles.${v.id}.name`)} id={v.id} />
                </div>
              </li>
            ))}
          </ul>
          <Sprockets />
        </div>
        <Container>
          <dl className="mt-12 grid gap-8 md:grid-cols-3">
            {media.videoStyles.map((v) => (
              <div key={v.id}>
                <dt className="font-serif text-2xl text-gold-soft">{t(`styles.${v.id}.name`)}</dt>
                <dd className="mt-2 leading-relaxed text-white/75">{t(`styles.${v.id}.body`)}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-sm text-white/55">{t("styles.posterNote")}</p>
        </Container>
      </section>

      {/* How to get one, set like a menu */}
      <section className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl">{t("prices.title")}</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-soft">{t("prices.note")}</p>
          </div>
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {prices.map((p) => (
              <li key={p.name} className="py-6">
                <div className="flex items-baseline gap-3">
                  <h3 className="font-serif text-2xl">{p.name}</h3>
                  <span aria-hidden className="mb-1.5 min-w-6 flex-1 border-b-2 border-dotted border-gold/70" />
                  <span className="shrink-0 font-semibold text-maroon">{p.price}</span>
                </div>
                <p className="mt-1.5 max-w-lg leading-relaxed text-ink-soft">{p.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* What we need, as a shot list */}
      <section className="border-t border-gold/30 bg-cream py-20 sm:py-28">
        <Container className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 className="font-serif text-4xl sm:text-5xl">{t("needs.title")}</h2>
          <ol className="rounded-2xl bg-ink p-6 text-white shadow-xl shadow-ink/20 sm:p-8">
            <li aria-hidden className="mb-4 flex justify-between border-b border-white/15 pb-4 text-xs font-semibold tracking-[0.2em] text-gold-soft uppercase">
              <span>{t("needs.listLabel")}</span>
              <span>Vivah Sandesh</span>
            </li>
            {needs.map((n, i) => (
              <li key={n} className="flex gap-5 border-b border-white/10 py-4 last:border-0">
                <span className="shrink-0 font-mono text-sm text-gold-soft">{t("needs.scene", { n: String(i + 1).padStart(2, "0") })}</span>
                <span className="leading-relaxed text-white/90">{n}</span>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CtaBand page="other" title={t("ctaTitle")} body={t("ctaBody")} />
    </>
  );
}
