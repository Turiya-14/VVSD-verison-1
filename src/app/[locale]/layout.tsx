import type { Metadata, Viewport } from "next";
import { Eczar, Mukta } from "next/font/google";
import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import Script from "next/script";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { site } from "@/lib/site";
import "../globals.css";

/*
 * Two Indian-designed families, each covering Latin and Devanagari in one design, so English,
 * मराठी and हिंदी pages share the same letterforms.
 *   Eczar (Rosetta, Vaibhav Singh): headings.   Mukta (Ek Type): body text.
 * Only the Latin files are preloaded; Devanagari files load on pages that use them (unicode-range).
 */
const eczar = Eczar({ subsets: ["latin"], variable: "--font-eczar", display: "swap" });
const mukta = Mukta({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mukta",
  display: "swap",
});

const gaId = process.env.NEXT_PUBLIC_GA_ID;

/** Namespaces the client components need; the rest stay on the server. */
const clientNamespaces = ["whatsapp", "planNames", "store", "nav", "demo", "templatePage", "media"] as const;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("meta");
  return {
    metadataBase: new URL(site.url),
    title: { default: t("home.title"), template: `%s · ${site.name}` },
    description: t("home.description"),
    applicationName: site.name,
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#8C1D40",
};

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = await rootLocale();
  if (!hasLocale(routing.locales, locale)) notFound();

  const messages = await getMessages();
  const clientMessages = Object.fromEntries(clientNamespaces.map((ns) => [ns, messages[ns]]));

  return (
    <html
      lang={locale}
      className={`${eczar.variable} ${mukta.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col">
        {/* Site pages add the header and footer in (site)/layout.tsx; demo invites render full screen. */}
        <NextIntlClientProvider messages={clientMessages}>{children}</NextIntlClientProvider>

        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
