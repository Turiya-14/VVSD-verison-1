"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useMemo } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import {
  FILTER_KEYS,
  FILTER_OPTIONS,
  type FilterKey,
  matches,
  type StoreFilters,
  type Template,
} from "@/lib/template-types";
import { TemplateGrid } from "./TemplateCard";
import { WhatsAppButton } from "./WhatsAppButton";

function readFilters(params: URLSearchParams): StoreFilters {
  const f: Record<string, string> = {};
  for (const key of FILTER_KEYS) {
    const value = params.get(key);
    if (value && FILTER_OPTIONS[key].includes(value)) f[key] = value;
  }
  return f as StoreFilters;
}

/** Filters (tradition, style, event, language, price) kept in the URL query string. */
export function InvitesStore({ templates }: { templates: Template[] }) {
  const t = useTranslations("store");
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const filters = readFilters(new URLSearchParams(params.toString()));
  const active = Object.keys(filters).length;

  const results = useMemo(() => templates.filter((tpl) => matches(tpl, filters)), [templates, filters]);

  function setFilter(key: FilterKey, value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    router.replace({ pathname, query: Object.fromEntries(next) }, { scroll: false });
  }

  return (
    <div>
      <form
        className="mb-8 rounded-2xl border border-ink/10 bg-white p-4 shadow-sm sm:p-5"
        aria-label={t("filtersLabel")}
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {FILTER_KEYS.map((key) => (
            <label key={key} htmlFor={`filter-${key}`} className="flex flex-col gap-1.5 text-sm font-medium text-ink-soft">
              {t(`filters.${key}`)}
              <select
                id={`filter-${key}`}
                value={filters[key] ?? ""}
                onChange={(e) => setFilter(key, e.target.value)}
                className="h-11 rounded-lg border border-ink/15 bg-bg px-3 text-[15px] text-ink focus:border-maroon"
              >
                <option value="">{t("all")}</option>
                {FILTER_OPTIONS[key].map((opt) => (
                  <option key={opt} value={opt}>
                    {t(`options.${key}.${opt}`)}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
          <p aria-live="polite" className="text-ink-soft">
            {t("count", { count: results.length })}
          </p>
          {active > 0 && (
            <button
              type="button"
              onClick={() => router.replace(pathname, { scroll: false })}
              className="font-semibold text-maroon underline underline-offset-4"
            >
              {t("clear")}
            </button>
          )}
        </div>
      </form>

      {results.length > 0 ? (
        <TemplateGrid templates={results} page="invites" />
      ) : (
        <div className="rounded-2xl border border-dashed border-maroon/30 bg-white px-6 py-14 text-center">
          <h3 className="font-serif text-2xl font-semibold">{t("emptyTitle")}</h3>
          <p className="mx-auto mt-3 max-w-md text-ink-soft">{t("emptyBody")}</p>
          <WhatsAppButton page="invites" location="empty-state" topic={t("emptyMessage")} className="mt-6" />
        </div>
      )}
    </div>
  );
}
