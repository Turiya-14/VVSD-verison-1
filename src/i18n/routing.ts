import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // The site is in English only. Marathi and Hindi translations are kept in archive/messages
  // and can come back by adding the locale here and its file to messages/.
  locales: ["en"],
  defaultLocale: "en",
  // English lives at / with no prefix.
  localePrefix: "as-needed",
  localeDetection: false,
  // hreflang tags are written by each page's metadata instead.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
