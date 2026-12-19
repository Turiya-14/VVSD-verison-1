import { getTranslations } from "next-intl/server";
import { CtaBand, Faq, PageHero } from "@/components/Sections";
import { Container, JsonLd } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export function generateMetadata() {
  return pageMetadata("faq", "/faq");
}

type Group = { title: string; items: { q: string; a: string }[] };

export default async function FaqPage() {
  const t = await getTranslations("faq");
  const groups = t.raw("groups") as Group[];
  const id = (i: number) => `topic-${i + 1}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: groups.flatMap((g) =>
            g.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
          ),
        }}
      />
      <PageHero title={t("title")} intro={t("intro")} />

      <section className="py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[15rem_1fr] lg:gap-16">
          {/* Topics: chips on phones, a list that stays in view on large screens */}
          <nav aria-label={t("topicsLabel")} className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <p className="hidden text-xs font-semibold tracking-[0.18em] text-ink-soft uppercase lg:block">{t("topicsLabel")}</p>
            <ul className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:mt-4 lg:block lg:space-y-1 lg:overflow-visible lg:px-0">
              {groups.map((g, i) => (
                <li key={g.title} className="shrink-0">
                  <a
                    href={`#${id(i)}`}
                    className="block rounded-full border border-maroon/25 bg-white px-4 py-2 text-sm font-semibold whitespace-nowrap text-maroon transition-colors hover:border-maroon lg:rounded-lg lg:border-0 lg:bg-transparent lg:px-3 lg:text-base lg:font-medium lg:text-ink lg:hover:bg-rose-tint lg:hover:text-maroon"
                  >
                    {g.title}
                    <span className="ml-2 text-ink-soft lg:float-right">{g.items.length}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0 space-y-16">
            {groups.map((g, i) => (
              <section key={g.title} id={id(i)} aria-labelledby={`${id(i)}-h`} className="scroll-mt-24">
                <h2 id={`${id(i)}-h`} className="mb-5 font-serif text-3xl sm:text-4xl">
                  {g.title}
                </h2>
                <Faq items={g.items} />
              </section>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand page="other" title={t("ctaTitle")} body={t("ctaBody")} />
    </>
  );
}
