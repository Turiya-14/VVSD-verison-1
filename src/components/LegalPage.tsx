import { getTranslations } from "next-intl/server";
import { site } from "@/lib/site";
import { PageHero } from "./Sections";
import { Container, Todo } from "./ui";
import type { PageKey } from "./WhatsAppButton";
import { WhatsAppButton } from "./WhatsAppButton";

type Section = { heading: string; paragraphs?: string[]; list?: string[]; note?: string };

/** Privacy, Terms and Refunds share this layout; their text lives in messages/<locale>.json under legal.<doc>. */
export async function LegalPage({ doc, page }: { doc: "privacy" | "terms" | "refunds"; page: PageKey }) {
  const t = await getTranslations(`legal.${doc}`);
  const tl = await getTranslations("legal");
  const sections = t.raw("sections") as Section[];

  return (
    <>
      <PageHero title={t("title")} intro={t("intro")} />
      <section className="py-12 sm:py-16">
        <Container className="max-w-3xl">
          <p className="mb-2 text-sm text-ink-soft">{tl("updated")}</p>
          {/* TODO(Viraj): have a lawyer review these drafts before launch, then remove this marker. */}
          <p className="mb-8 text-sm text-ink-soft">
            <Todo>{tl("draftNote")}</Todo>
          </p>
          <div className="prose-legal">
            {sections.map((s) => (
              <section key={s.heading}>
                <h2 className="font-serif font-semibold">{s.heading}</h2>
                {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                {s.list && (
                  <ul>
                    {s.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                )}
                {s.note && <p>{s.note}</p>}
              </section>
            ))}
            <section>
              <h2 className="font-serif font-semibold">{tl("contactHeading")}</h2>
              <p>{tl("contactBody")}</p>
              <p>
                {tl("emailLabel")}: {site.email ?? <Todo>{tl("todoEmail")}</Todo>}
                <br />
                {tl("addressLabel")}:{" "}
                {site.address
                  ? `${site.address.street}, ${site.address.locality}, ${site.address.city} ${site.address.postalCode}`
                  : <Todo>{tl("todoAddress")}</Todo>}
              </p>
            </section>
          </div>
          <WhatsAppButton page={page} location="legal" variant="outline" className="mt-10" />
        </Container>
      </section>
    </>
  );
}
