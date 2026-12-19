"use client";

import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { track } from "@/lib/analytics";
import { whatsappHref } from "@/lib/whatsapp";
import { type PageKey, WhatsAppIcon } from "./WhatsAppButton";

const pageByPath: Record<string, PageKey> = {
  "/": "home",
  "/invites": "invites",
  "/pricing": "pricing",
  "/how-it-works": "howItWorks",
  "/contact": "contact",
  "/privacy": "privacy",
  "/terms": "terms",
  "/refunds": "refunds",
};

export function FloatingWhatsApp() {
  const t = useTranslations("whatsapp");
  const pathname = usePathname();
  const page = pageByPath[pathname] ?? "other";
  const href = whatsappHref(`${t("greeting")} ${t("fromPage", { page: t(`pages.${page}`) })}`);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("floating")}
      title={t("floating")}
      onClick={() => track("whatsapp_click", { page, location: "floating" })}
      className="wa-float fixed right-4 bottom-4 z-40 flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold bg-maroon text-gold-soft shadow-lg shadow-maroon/30 transition-[transform,background-color] hover:scale-105 hover:bg-maroon-deep sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
