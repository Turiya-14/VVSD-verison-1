import { routing } from "@/i18n/routing";

/** "/pricing" -> "/mr/pricing" for Marathi, unchanged for English (no redirect hop). */
export function localePath(locale: string, path: string) {
  if (locale === routing.defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}
