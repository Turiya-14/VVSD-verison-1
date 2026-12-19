import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { DemoInvite } from "@/components/demo/DemoInvite";
import { themes } from "@/components/demo/themes";
import { DEMO_STYLES, isDemoStyle } from "@/lib/demo";
import { localePath } from "@/lib/paths";
import { localized } from "@/lib/template-types";
import { getTemplates } from "@/lib/templates";

// The whole demo depends on the style in the URL: there is no shared shell to prefetch.
export const instant = false;

export function generateStaticParams() {
  return DEMO_STYLES.map((style) => ({ style }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/demo/[style]">): Promise<Metadata> {
  const { style } = await params;
  const locale = await getLocale();
  const t = await getTranslations("demo");
  const template = (await getTemplates()).find((tpl) => tpl.slug === style);
  const name = template ? localized(template.name, locale) : style;
  return {
    title: t("metaTitle", { name }),
    description: t("metaDescription", { name }),
    // Demos are sales tools; the template page is the one to rank.
    robots: { index: false, follow: true },
    alternates: { canonical: localePath(locale, `/invites/${style}`) },
  };
}

export async function generateViewport({ params }: PageProps<"/[locale]/demo/[style]">): Promise<Viewport> {
  const { style } = await params;
  const bg = isDemoStyle(style) ? (themes[style].vars as Record<string, string>)["--d-bg"] : "#8C1D40";
  return { themeColor: bg };
}

export default async function DemoPage({ params }: PageProps<"/[locale]/demo/[style]">) {
  const { style } = await params;
  if (!isDemoStyle(style)) notFound();
  return <DemoInvite style={style} />;
}
