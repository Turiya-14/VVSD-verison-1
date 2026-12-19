import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { localePath } from "./paths";
import { site } from "./site";

export { localePath };

export type MetaKey =
  | "home"
  | "invites"
  | "pricing"
  | "howItWorks"
  | "contact"
  | "privacy"
  | "terms"
  | "refunds"
  | "dashboardDemo"
  | "cinematicVideos"
  | "about"
  | "faq"
  | "realWeddings";

export function alternates(locale: string, path: string): Metadata["alternates"] {
  return { canonical: localePath(locale, path) };
}

export async function pageMetadata(key: MetaKey, path: string): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations("meta");
  const title = t(`${key}.title`);
  const description = t(`${key}.description`);
  const url = localePath(locale, path);

  return {
    // The home page title stands alone; the others get " · Vivah Sandesh" from the layout.
    title: key === "home" ? { absolute: title } : title,
    description,
    alternates: alternates(locale, path),
    openGraph: {
      type: "website",
      siteName: site.name,
      title: key === "home" ? title : `${title} · ${site.name}`,
      description,
      url,
      locale: `${locale}_IN`,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: t("ogAlt") }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og.jpg"],
    },
  };
}

/** LocalBusiness structured data. Leaves out any detail that is still missing. */
export function localBusinessJsonLd(description: string) {
  const a = site.address;
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    description,
    url: site.url,
    logo: `${site.url}/logo.png`,
    image: `${site.url}/og.jpg`,
    priceRange: "₹₹",
    areaServed: site.areaServed.map((name) => ({ "@type": "Place", name })),
    sameAs: [site.instagram],
    availableLanguage: ["en", "mr", "hi"],
    ...(site.phone && { telephone: site.phone }),
    ...(site.email && { email: site.email }),
    ...(a && {
      address: {
        "@type": "PostalAddress",
        streetAddress: a.street,
        addressLocality: a.city,
        addressRegion: a.region,
        postalCode: a.postalCode,
        addressCountry: "IN",
      },
    }),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: site.hours.opens,
      closes: site.hours.closes,
    },
  };
}
