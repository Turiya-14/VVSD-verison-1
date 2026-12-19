import { getLocale, getTranslations } from "next-intl/server";
import { DashboardDemo } from "@/components/dashboard/DashboardDemo";
import { CtaBand, PageHero } from "@/components/Sections";
import { Container } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { demoWedding, pick } from "@/lib/demo";
import { pageMetadata } from "@/lib/seo";

export function generateMetadata() {
  return pageMetadata("dashboardDemo", "/dashboard-demo");
}

export default async function DashboardDemoPage() {
  const t = await getTranslations("dashboardDemo");
  const locale = await getLocale();
  const couple = `${pick(demoWedding.bride, locale)} & ${pick(demoWedding.groom, locale)}`;

  return (
    <>
      <PageHero title={t("title")} intro={t("intro", { couple })} />
      <section className="bg-[#EFE7DD] py-14 sm:py-20">
        <Container className="max-w-7xl">
          {/* The dashboard, shown in a browser window the way families open it */}
          <div className="overflow-hidden rounded-2xl bg-white shadow-2xl shadow-maroon/15 ring-1 ring-ink/10">
            <div aria-hidden className="flex items-center gap-3 border-b border-ink/10 bg-[#F6F1EA] px-4 py-3">
              <span className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-[#E5867A]" />
                <span className="h-3 w-3 rounded-full bg-[#E9C46A]" />
                <span className="h-3 w-3 rounded-full bg-[#8DBF7F]" />
              </span>
              <span className="mx-auto max-w-sm flex-1 truncate rounded-full bg-white px-4 py-1 text-center text-xs text-ink-soft">{t("browserAddress")}</span>
              <span className="w-12" />
            </div>
            <div className="p-4 sm:p-8">
              <DashboardDemo />
            </div>
          </div>
          <p className="mt-8 max-w-3xl leading-relaxed text-ink-soft">
            {t("note")}{" "}
            <Link href="/pricing" className="font-semibold text-maroon underline underline-offset-4">
              {t("comparePlans")}
            </Link>
          </p>
        </Container>
      </section>
      <CtaBand page="howItWorks" title={t("ctaTitle")} body={t("ctaBody")} />
    </>
  );
}
