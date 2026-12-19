import type { NextConfig } from "next";
import createMDX from "@next/mdx";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Inlined at build time so client components (the WhatsApp button) can read it.
  // Optional: the business number in src/lib/site.ts is used when this is empty.
  env: {
    WHATSAPP_NUMBER: process.env.WHATSAPP_NUMBER ?? "",
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");
// Real-wedding case studies are .mdx files in content/real-weddings, imported by slug.
const withMDX = createMDX({});

export default withNextIntl(withMDX(nextConfig));
