import { useTranslations } from "next-intl";
import { formatINR, plans } from "@/lib/site";
import { CheckIcon, cx } from "./ui";
import { WhatsAppButton, type PageKey } from "./WhatsAppButton";

/** The three plans from the updated deck, priced per event. Each includes everything in the one before. */
export function PlanCards({ page }: { page: PageKey }) {
  const t = useTranslations("plans");
  const tc = useTranslations("common");

  return (
    <ul className="grid items-stretch gap-6 md:grid-cols-3">
      {plans.map((plan, i) => {
        const popular = "popular" in plan && plan.popular;
        const points = t.raw(`${plan.id}.points`) as string[];
        const previous = i > 0 ? plans[i - 1] : null;
        return (
          <li
            key={plan.id}
            data-reveal
            className={cx(
              "relative flex flex-col rounded-3xl border p-7 transition-transform duration-500 hover:-translate-y-1",
              popular
                ? "on-maroon border-maroon bg-maroon text-white shadow-2xl shadow-maroon/25 md:-my-4 md:py-11"
                : "border-ink/10 bg-white shadow-sm",
            )}
          >
            {popular && (
              <p className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1 text-xs font-bold tracking-wider text-ink uppercase">
                {tc("mostPopular")}
              </p>
            )}
            <h3 className={cx("font-serif text-3xl", popular ? "text-white" : "text-ink")}>{t(`${plan.id}.name`)}</h3>
            <p className="mt-4">
              {plan.price !== null ? (
                <>
                  <span className={cx("font-serif text-4xl", popular ? "text-gold-soft" : "text-maroon")}>{formatINR(plan.price)}</span>
                  <span className={cx("ml-1 text-sm", popular ? "text-white/80" : "text-ink-soft")}>{tc("perEvent")}</span>
                </>
              ) : (
                <>
                  <span className="font-serif text-4xl text-maroon">{t("basePlan")}</span>
                  <span className="mt-1 block text-sm text-ink-soft">{t("askUs")}</span>
                </>
              )}
            </p>
            <p className={cx("mt-1 text-sm italic", popular ? "text-rose" : "text-maroon")}>{t(`${plan.id}.guests`)}</p>
            <ul className="mt-6 flex-1 space-y-3 text-[15px]">
              {previous && (
                <li className={cx("text-sm font-semibold", popular ? "text-white/90" : "text-ink")}>
                  {t("everythingIn", { plan: t(`${previous.id}.name`) })}
                </li>
              )}
              {points.map((p) => (
                <li key={p} className="flex gap-2.5">
                  <CheckIcon className="text-maroon" />
                  <span className={popular ? "text-white/90" : "text-ink-soft"}>{p}</span>
                </li>
              ))}
            </ul>
            <WhatsAppButton
              page={page}
              plan={plan.id}
              location="plan-card"
              variant={popular ? "solid" : "outline"}
              className="mt-8 w-full !px-4 text-sm"
            >
              {t("choose", { plan: t(`${plan.id}.name`) })}
            </WhatsAppButton>
          </li>
        );
      })}
    </ul>
  );
}
