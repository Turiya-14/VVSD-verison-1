import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { DemoStrip } from "@/components/DemoStrip";
import { CtaBand, PageHero } from "@/components/Sections";
import { Container } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { formatShortDate, pick } from "@/lib/demo";
import { getPublishedCaseStudies } from "@/lib/real-weddings";
import { pageMetadata } from "@/lib/seo";

export function generateMetadata() {
  return pageMetadata("realWeddings", "/real-weddings");
}

export default async function RealWeddingsPage() {
  const t = await getTranslations("realWeddings");
  const locale = await getLocale();
  const stories = await getPublishedCaseStudies();

  return (
    <>
      <PageHero title={t("title")} intro={t("intro")} />
      <section className="py-12 sm:py-16">
        <Container>
          {stories.length > 0 ? (
            <ul className="grid gap-8 md:grid-cols-2">
              {stories.map(({ slug, meta }) => (
                <li key={slug} className="group relative overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-sm">
                  {meta.cover && (
                    <div className="relative aspect-[16/10] bg-cream">
                      <Image src={meta.cover} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                    </div>
                  )}
                  <div className="p-6">
                    <p className="text-sm text-ink-soft">
                      {pick(meta.place, locale)} · {formatShortDate(new Date(`${meta.date}T12:00:00+05:30`), locale)}
                    </p>
                    <h2 className="mt-1 font-serif text-3xl font-semibold">
                      <Link href={`/real-weddings/${slug}`} className="after:absolute after:inset-0 hover:text-maroon">
                        {pick(meta.couple, locale)}
                      </Link>
                    </h2>
                    <p className="mt-2 leading-relaxed text-ink-soft">{pick(meta.summary, locale)}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div>
              <div className="mb-10 max-w-2xl rounded-2xl border border-dashed border-maroon/30 bg-white p-6">
                <h2 className="font-serif text-2xl font-semibold">{t("emptyTitle")}</h2>
                <p className="mt-2 leading-relaxed text-ink-soft">{t("emptyBody")}</p>
              </div>
              <h2 className="mb-6 font-serif text-3xl font-semibold">{t("demosTitle")}</h2>
              <DemoStrip location="real-weddings" />
            </div>
          )}
        </Container>
      </section>
      <CtaBand page="other" />
    </>
  );
}
