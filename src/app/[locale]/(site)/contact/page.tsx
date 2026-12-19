import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons";
import { PageHero } from "@/components/Sections";
import { Container, JsonLd, Todo } from "@/components/ui";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { localBusinessJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateMetadata() {
  return pageMetadata("contact", "/contact");
}

/** One line of the visiting card. The icon sits inside the term, so each term pairs with its value. */
function Detail({ icon, label, children }: { icon: IconName; label: string; children: ReactNode }) {
  return (
    <div className="py-4">
      <dt className="flex items-center justify-center gap-2 text-xs font-semibold tracking-[0.18em] text-ink-soft uppercase">
        <Icon name={icon} className="h-4 w-4 text-maroon" />
        {label}
      </dt>
      <dd className="mt-1 text-lg text-ink">{children}</dd>
    </div>
  );
}

export default async function ContactPage() {
  const t = await getTranslations("contact");
  const tMeta = await getTranslations("meta");
  const a = site.address;

  return (
    <>
      <JsonLd data={localBusinessJsonLd(tMeta("home.description"))} />
      <PageHero
        title={t("title")}
        intro={t("intro")}
        aside={
          <div className="mx-auto w-full max-w-sm rounded-3xl bg-[#F1E9DF] p-5 shadow-xl shadow-maroon/10">
            <div className="-mx-5 -mt-5 mb-4 flex items-center gap-2.5 rounded-t-3xl bg-maroon px-5 py-3 text-white">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-maroon-deep">
                <Image src="/brand/logo-mark.png" alt="" width={240} height={240} className="h-6 w-6" />
              </span>
              <span className="text-sm font-semibold">Vivah Sandesh</span>
            </div>
            <p className="mb-3 text-center text-[11px] font-semibold text-ink-soft">{t("chat.example")}</p>
            <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-[#E3F1D5] px-4 py-3 text-[15px] leading-snug shadow-sm">{t("chat.family")}</div>
            <div className="mt-3 max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-[15px] leading-snug shadow-sm">
              <p className="mb-1 text-xs font-semibold text-maroon">Vivah Sandesh</p>
              {t("chat.us")}
            </div>
          </div>
        }
      >
        <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
          <WhatsAppButton page="contact" location="contact-hero" className="text-lg" />
          <p className="text-sm text-ink-soft">{t("whatsappBody")}</p>
        </div>
      </PageHero>

      {/* Details, set as a visiting card */}
      <section className="py-20 sm:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-md rounded-sm border border-gold/70 bg-white px-8 py-10 text-center shadow-2xl shadow-maroon/10">
            <div aria-hidden className="pointer-events-none absolute inset-2 rounded-sm border border-gold/30" />
            <p className="font-serif text-3xl text-maroon">Vivah Sandesh</p>
            <p className="mt-1 text-sm text-ink-soft">{t("cardTagline")}</p>
            <dl className="mt-6 divide-y divide-gold/25">
              <Detail icon="phone" label={t("phone")}>
                {site.phone ? (
                  <a className="hover:text-maroon" href={`tel:${site.phone.replace(/\s/g, "")}`}>
                    {site.phone}
                  </a>
                ) : (
                  <Todo>{t("todoPhone")}</Todo>
                )}
              </Detail>
              <Detail icon="mail" label={t("email")}>
                {site.email ? (
                  <a className="hover:text-maroon" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                ) : (
                  <Todo>{t("todoEmail")}</Todo>
                )}
              </Detail>
              <Detail icon="pin" label={t("address")}>
                {a ? (
                  <address className="not-italic">
                    {a.street}, {a.locality}
                    <br />
                    {a.city} {a.postalCode}, {a.region}
                  </address>
                ) : (
                  <Todo>{t("todoAddress")}</Todo>
                )}
              </Detail>
              <Detail icon="clock" label={t("hours")}>
                {t("hoursValue")}
              </Detail>
              <Detail icon="heart" label="Instagram">
                <a className="hover:text-maroon" href={site.instagram} target="_blank" rel="noopener noreferrer">
                  @vivahsandesh
                </a>
              </Detail>
            </dl>
          </div>

          <div>
            <h2 className="font-serif text-4xl sm:text-5xl">{t("areasTitle")}</h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink-soft">{t("areasBody")}</p>
            <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-2xl border border-ink/10 bg-white">
              {site.mapEmbedUrl ? (
                <iframe title={t("mapTitle")} src={site.mapEmbedUrl} className="absolute inset-0 h-full w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              ) : (
                <div className="absolute inset-0 grid place-items-center bg-cream p-6 text-center text-ink-soft">
                  <Todo>{t("todoMap")}</Todo>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
