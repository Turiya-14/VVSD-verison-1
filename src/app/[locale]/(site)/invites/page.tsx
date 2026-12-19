import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { FannedCards } from "@/components/home/HomeVisuals";
import { InvitesStore } from "@/components/InvitesStore";
import { CtaBand, PageHero } from "@/components/Sections";
import { TemplateGrid } from "@/components/TemplateCard";
import { Container } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { getTemplates } from "@/lib/templates";

export function generateMetadata() {
  return pageMetadata("invites", "/invites");
}

export default async function InvitesPage() {
  const t = await getTranslations("invites");
  const templates = await getTemplates();

  return (
    <>
      <PageHero title={t("title")} intro={t("intro")} aside={<FannedCards />} />
      <section className="py-14 sm:py-20">
        <Container>
          <h2 className="sr-only">{t("listHeading")}</h2>
          {/* The prerendered page shows every design; filters take over once the page is interactive. */}
          <Suspense fallback={<TemplateGrid templates={templates} page="invites" />}>
            <InvitesStore templates={templates} />
          </Suspense>
          <p className="mt-10 max-w-2xl text-sm text-ink-soft">{t("note")}</p>
        </Container>
      </section>
      <CtaBand page="invites" title={t("ctaTitle")} body={t("ctaBody")} />
    </>
  );
}
