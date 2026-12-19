import { getTranslations } from "next-intl/server";
import { CtaBand, PageHero } from "@/components/Sections";
import { Container, Todo } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";

export function generateMetadata() {
  return pageMetadata("about", "/about");
}

export default async function AboutPage() {
  const t = await getTranslations("about");
  const story = t.raw("story.paragraphs") as string[];
  const values = t.raw("values.items") as { title: string; body: string }[];
  const words = t.raw("meaning.words") as { word: string; reading: string; gloss: string }[];

  return (
    <>
      <PageHero
        title={t("title")}
        intro={t("intro")}
        aside={
          // The name, spelled out: what "Vivah Sandesh" means.
          <div className="relative mx-auto w-full max-w-sm rounded-sm border border-gold/60 bg-white px-8 py-10 text-center shadow-xl shadow-maroon/10">
            <div aria-hidden className="pointer-events-none absolute inset-2 rounded-sm border border-gold/30" />
            {words.map((w, i) => (
              <div key={w.word} className={i > 0 ? "mt-6 border-t border-gold/30 pt-6" : undefined}>
                <p lang="hi" className="font-serif text-6xl leading-tight text-maroon">
                  {w.word}
                </p>
                <p className="mt-1 text-sm font-semibold tracking-[0.2em] text-ink-soft uppercase">{w.reading}</p>
                <p className="mt-1 font-serif text-xl italic">{w.gloss}</p>
              </div>
            ))}
          </div>
        }
      />

      {/* The story, read like a letter */}
      <section className="py-20 sm:py-28">
        <Container className="max-w-3xl">
          <h2 className="font-serif text-4xl sm:text-5xl">{t("story.title")}</h2>
          <div className="mt-8 space-y-6 text-lg leading-relaxed text-ink-soft">
            {story.map((p, i) => (
              <p key={p} className={i === 0 ? "font-serif text-2xl leading-snug text-ink sm:text-[1.7rem]" : undefined}>
                {p}
              </p>
            ))}
            {/* TODO(Viraj): the founder's own story, in their words. */}
            <p>
              <Todo>{t("story.todo")}</Todo>
            </p>
          </div>
        </Container>
      </section>

      {/* How we work */}
      <section className="border-y border-gold/30 bg-white py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 className="font-serif text-4xl sm:text-5xl">{t("values.title")}</h2>
          <dl className="divide-y divide-ink/10 border-y border-ink/10">
            {values.map((v) => (
              <div key={v.title} className="grid gap-1 py-6 sm:grid-cols-[11rem_1fr] sm:gap-8">
                <dt className="font-serif text-2xl text-maroon">{v.title}</dt>
                <dd className="text-lg leading-relaxed text-ink-soft">{v.body}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* The team */}
      <section className="py-20 sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl">{t("team.title")}</h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink-soft">{t("team.body")}</p>
          </div>
          {/* TODO(Viraj): team photos and names replace these empty frames. */}
          <div className="grid grid-cols-3 gap-4">
            {[-3, 2, -1].map((tilt, i) => (
              <figure key={i} className="bg-white p-2 pb-8 shadow-lg shadow-ink/10" style={{ rotate: `${tilt}deg` }}>
                <div className="aspect-[4/5] bg-rose-tint" />
              </figure>
            ))}
            <p className="col-span-3 text-center">
              <Todo>{t("team.todo")}</Todo>
            </p>
          </div>
        </Container>
      </section>

      <CtaBand page="other" />
    </>
  );
}
