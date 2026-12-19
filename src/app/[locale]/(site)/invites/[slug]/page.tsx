import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { CtaBand } from "@/components/Sections";
import { TemplateGrid } from "@/components/TemplateCard";
import { TemplateStudio } from "@/components/TemplateStudio";
import { CheckIcon, Container, JsonLd } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { alternates, localePath } from "@/lib/seo";
import { formatINR, plans, site } from "@/lib/site";
import { localized, type Template } from "@/lib/template-types";
import { getTemplates } from "@/lib/templates";

export async function generateStaticParams() {
  return (await getTemplates()).map((tpl) => ({ slug: tpl.slug }));
}

async function findTemplate(slug: string) {
  return (await getTemplates()).find((tpl) => tpl.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/[locale]/invites/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const tpl = await findTemplate(slug);
  if (!tpl) return {};
  const locale = await getLocale();
  const t = await getTranslations("templatePage");
  const name = localized(tpl.name, locale);
  const title = t("metaTitle", { name });
  const description = localized(tpl.description, locale);
  const path = `/invites/${slug}`;
  return {
    title,
    description,
    alternates: alternates(locale, path),
    openGraph: {
      type: "website",
      siteName: site.name,
      title: `${title} · ${site.name}`,
      description,
      url: localePath(locale, path),
      images: [{ url: tpl.poster, width: 600, height: 900, alt: name }],
    },
  };
}

export default function TemplatePage({ params }: PageProps<"/[locale]/invites/[slug]">) {
  // Only the design-specific body waits on the URL; the header and footer stay instant.
  return (
    <Suspense fallback={<TemplateSkeleton />}>
      <TemplateBody params={params} />
    </Suspense>
  );
}

function TemplateSkeleton() {
  return (
    <Container className="py-12 sm:py-16" aria-busy>
      <div className="h-5 w-40 animate-pulse rounded bg-ink/10" />
      <div className="mt-6 h-12 w-72 animate-pulse rounded bg-ink/10" />
      <div className="mt-10 grid gap-10 lg:grid-cols-[320px_1fr]">
        <div className="mx-auto aspect-[9/19] w-[min(80vw,300px)] animate-pulse rounded-[2.6rem] bg-ink/10" />
        <div className="h-96 animate-pulse rounded-2xl bg-ink/5" />
      </div>
    </Container>
  );
}

async function TemplateBody({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const all = await getTemplates();
  const tpl = all.find((x) => x.slug === slug);
  if (!tpl) notFound();

  const locale = await getLocale();
  const t = await getTranslations("templatePage");
  const tStore = await getTranslations("store");
  const tPlans = await getTranslations("plans");
  const name = localized(tpl.name, locale);
  const plan = plans.find((p) => p.id === tpl.plan) ?? plans[0];
  const included = tPlans.raw(`${plan.id}.points`) as string[];
  const related = pickRelated(all, tpl);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: `${name} · ${site.name}`,
          description: localized(tpl.description, locale),
          image: site.url + tpl.poster,
          brand: { "@type": "Brand", name: site.name },
          ...(plan.price !== null && {
            offers: {
              "@type": "Offer",
              priceCurrency: "INR",
              price: plan.price,
              availability: "https://schema.org/InStock",
              url: site.url + localePath(locale, `/invites/${slug}`),
            },
          }),
        }}
      />

      <section className="border-b border-gold/30 bg-cream">
        <Container className="py-10 sm:py-14">
          <nav aria-label={t("breadcrumb")} className="text-sm text-ink-soft">
            <Link href="/invites" className="hover:text-maroon">
              {tStore("breadcrumbStore")}
            </Link>{" "}
            <span aria-hidden>›</span> <span aria-current="page">{name}</span>
          </nav>
          <h1 className="mt-4 font-serif text-4xl font-semibold sm:text-5xl">{t("title", { name })}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">{localized(tpl.description, locale)}</p>
          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[15px]">
            <div>
              <dt className="text-sm text-ink-soft">{t("languages")}</dt>
              <dd className="font-semibold">{tpl.languages.map((l) => tStore(`options.language.${l}`)).join(" · ")}</dd>
            </div>
            <div>
              <dt className="text-sm text-ink-soft">{t("traditions")}</dt>
              <dd className="font-semibold">{tpl.traditions.map((tr) => tStore(`options.tradition.${tr}`)).join(", ")}</dd>
            </div>
          </dl>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <TemplateStudio
            slug={tpl.slug}
            templateName={tpl.name.en}
            displayName={name}
            hasDemo={Boolean(tpl.demoUrl)}
            poster={tpl.poster}
            posterAlt={tStore("posterAlt", { name })}
            events={tpl.events.map((e) => ({ id: e, label: tStore(`options.event.${e}`) }))}
          />
        </Container>
      </section>

      <section className="border-y border-gold/30 bg-white py-12 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl font-semibold">{t("includedTitle")}</h2>
            <p className="mt-2 text-ink-soft">
              {t("includedIntro", { plan: tPlans(`${plan.id}.name`) })}{" "}
              <span className="font-semibold text-ink">
                {plan.price !== null ? `${formatINR(plan.price)} ${t("perEvent")}` : t("askPrice")}
              </span>
            </p>
            <ul className="mt-5 space-y-2.5">
              {included.map((p) => (
                <li key={p} className="flex gap-2.5 text-ink-soft">
                  <CheckIcon className="text-maroon" />
                  {p}
                </li>
              ))}
            </ul>
            <Link href="/pricing" className="mt-6 inline-block font-semibold text-maroon underline underline-offset-4">
              {t("comparePlans")}
            </Link>
          </div>
          <div>
            <h2 className="font-serif text-3xl font-semibold">{t("functionsTitle")}</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {tpl.events.map((e) => (
                <li key={e} className="rounded-full border border-maroon/25 px-4 py-2 text-[15px] text-maroon">
                  {tStore(`options.event.${e}`)}
                </li>
              ))}
            </ul>
            <p className="mt-5 leading-relaxed text-ink-soft">{t("functionsNote")}</p>
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="py-12 sm:py-16">
          <Container>
            <h2 className="mb-6 font-serif text-3xl font-semibold">{t("relatedTitle")}</h2>
            <TemplateGrid templates={related} page="invites" />
          </Container>
        </section>
      )}

      <CtaBand page="invites" title={t("ctaTitle")} body={t("ctaBody")} />
    </>
  );
}

/** Up to four other designs, same style first, then shared traditions. */
function pickRelated(all: Template[], tpl: Template) {
  const score = (x: Template) =>
    (x.style === tpl.style ? 2 : 0) + x.traditions.filter((tr) => tpl.traditions.includes(tr)).length * 0.1 + (x.demoUrl ? 0.5 : 0);
  return all
    .filter((x) => x.slug !== tpl.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, 4);
}
