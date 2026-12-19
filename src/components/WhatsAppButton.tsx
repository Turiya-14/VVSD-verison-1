"use client";

import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { track } from "@/lib/analytics";
import type { PlanId } from "@/lib/site";
import { whatsappHref } from "@/lib/whatsapp";
import { buttonStyles, cx } from "./ui";

export type PageKey =
  | "home"
  | "invites"
  | "pricing"
  | "howItWorks"
  | "contact"
  | "privacy"
  | "terms"
  | "refunds"
  | "other";

type Props = {
  /** Which page the button sits on; named in the pre-filled message. */
  page: PageKey;
  /** Display name of a template, e.g. "Royal Palace". */
  template?: string;
  plan?: PlanId;
  /** One extra, already translated sentence for the message. */
  topic?: string;
  /** Where on the page the button is, for analytics (e.g. "hero", "card"). */
  location?: string;
  variant?: "solid" | "outline" | "plain";
  className?: string;
  /** Full accessible name when the visible label is shortened. */
  ariaLabel?: string;
  children?: ReactNode;
};

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={cx("h-5 w-5 shrink-0", className)} fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91A9.86 9.86 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.2 8.2 0 0 1 8.24 8.25c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}

export function WhatsAppButton({
  page,
  template,
  plan,
  topic,
  location,
  variant = "solid",
  className,
  ariaLabel,
  children,
}: Props) {
  const t = useTranslations("whatsapp");
  const tPlan = useTranslations("planNames");
  const pageName = t(`pages.${page}`);

  const parts = [t("greeting")];
  parts.push(template ? t("template", { template, page: pageName }) : t("fromPage", { page: pageName }));
  if (plan) parts.push(t("plan", { plan: tPlan(plan) }));
  if (topic) parts.push(topic);
  const href = whatsappHref(parts.join(" "));

  const style =
    variant === "solid"
      ? buttonStyles.whatsapp
      : variant === "outline"
        ? buttonStyles.secondary
        : "inline-flex items-center gap-2 font-semibold text-maroon underline-offset-4 hover:underline";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={cx(style, className)}
      onClick={() => {
        track("whatsapp_click", { page, template, plan, location });
        if (plan) track("plan_select", { plan, page, location });
      }}
    >
      <WhatsAppIcon />
      {children ?? t("cta")}
    </a>
  );
}
