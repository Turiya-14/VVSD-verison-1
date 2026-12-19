"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { moreItems, navItems } from "@/lib/nav";
import { cx } from "./ui";

export function NavLinks() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  return (
    <ul className="hidden items-center gap-0.5 xl:flex">
      {navItems.map((item) => {
        const active = pathname === item.href;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cx(
                "rounded-full px-4 py-2 text-[15px] font-medium transition-colors",
                active ? "bg-white/15 text-white" : "text-white/85 hover:bg-white/10 hover:text-white",
              )}
            >
              {t(item.key)}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function MobileNav() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  // The menu belongs to the path it was opened on, so it closes by itself on navigation
  // (the header stays mounted between pages).
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpenOn(open ? null : pathname)}
        className="flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/10"
      >
        <span className="sr-only">{open ? t("close") : t("menu")}</span>
        <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      {open && (
        <div id="mobile-nav" className="absolute inset-x-0 top-full border-t border-white/10 bg-maroon-deep px-5 pb-6 shadow-xl">
          <ul className="flex flex-col py-2">
            <li>
              <Link href="/" className="block py-3 text-lg text-white" aria-current={pathname === "/" ? "page" : undefined}>
                {t("home")}
              </Link>
            </li>
            {[...navItems, ...moreItems].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="block border-t border-white/10 py-3 text-lg text-white"
                >
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
