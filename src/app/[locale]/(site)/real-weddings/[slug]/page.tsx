import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { VideoOnTap } from "@/components/Media";
import { CtaBand } from "@/components/Sections";
import { Container } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { formatShortDate, pick } from "@/lib/demo";
import { getPublishedCaseStudies } from "@/lib/real-weddings";
import { alternates } from "@/lib/seo";

export async function generateStaticParams() {
  const stories = await getPublishedCaseStudies();
  // Cache Components needs at least one param; the placeholder renders a 404 until a story is published.
  return stories.length ? stories.map((s) => ({ slug: s.slug })) : [{ slug: "__none__" }];
}

export async function generateMetadata({ params }: PageProps<"/[locale]/real-weddings/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const story = (await getPublishedCaseStudies()).find((s) => s.slug === slug);
  if (!story) return { robots: { index: false } };
  const locale = await getLocale();
  const t = await getTranslations("realWeddings");
  return {
    title: t("storyTitle", { couple: pick(story.meta.couple, locale) }),
    description: pick(story.meta.summary, locale),
    alternates: alternates(locale, `/real-weddings/${slug}`),
  };
}

export default function RealWeddingPage({ params }: PageProps<"/[locale]/real-weddings/[slug]">) {
  return (
    <Suspense fallback={<Container className="h-[60vh] py-16" aria-busy />}>
      <Story params={params} />
    </Suspense>
  );
}

async function Story({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = (await getPublishedCaseStudies()).find((s) => s.slug === slug);
  if (!story) notFound();
  const { meta, default: Body } = story;
  const locale = await getLocale();
  const t = await getTranslations("realWeddings");
  const couple = pick(meta.couple, locale);

  return (
    <>
      <section className="border-b border-gold/30 bg-cream">
        <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <nav className="text-sm text-ink-soft">
              <Link href="/real-weddings" className="hover:text-maroon">
                {t("eyebrow")}
              </Link>{" "}
              › <span aria-current="page">{couple}</span>
            </nav>
            <h1 className="mt-4 font-serif text-5xl font-semibold">{couple}</h1>
            <p className="mt-2 text-ink-soft">
              {pick(meta.place, locale)} · {formatShortDate(new Date(`${meta.date}T12:00:00+05:30`), locale)}
            </p>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{pick(meta.summary, locale)}</p>
            {meta.liveInvite && (
              <a href={meta.liveInvite} target="_blank" rel="noopener" className="mt-6 inline-block font-semibold text-maroon underline underline-offset-4">
                {t("viewInvite")}
              </a>
            )}
          </div>
          {meta.video ? (
            <div className="aspect-[9/16] max-h-[520px]">
              <VideoOnTap src={meta.video} poster={meta.cover ?? "/og.jpg"} title={t("videoTitle", { couple })} id={`case-${slug}`} />
            </div>
          ) : meta.cover ? (
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image src={meta.cover} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
          ) : null}
        </Container>
      </section>
      <section className="py-12 sm:py-16">
        <Container className="max-w-3xl">
          <Body />
          {meta.quote && <blockquote className="my-10 border-l-4 border-gold pl-5 font-serif text-2xl text-maroon italic">{pick(meta.quote, locale)}</blockquote>}
        </Container>
      </section>
      <CtaBand page="other" />
    </>
  );
}
