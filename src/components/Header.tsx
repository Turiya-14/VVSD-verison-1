import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MobileNav, NavLinks } from "./HeaderClient";
import { Container } from "./ui";
import { WhatsAppButton } from "./WhatsAppButton";

/** The Vivah Sandesh mark (speech bubbles and rings), off-white on transparent, for maroon backgrounds. */
export function LogoMark({ className, priority }: { className?: string; priority?: boolean }) {
  return <Image src="/brand/logo-mark.png" alt="" width={240} height={240} priority={priority} className={className} />;
}

export function Header() {
  const t = useTranslations("nav");
  return (
    <header className="on-maroon sticky top-0 z-30 bg-maroon text-white shadow-[0_1px_0_0_rgba(201,162,74,0.55)]">
      <Container className="relative">
        <nav aria-label={t("primary")} className="flex h-16 items-center justify-between gap-4 sm:h-18">
          <Link href="/" className="flex items-center gap-2.5" aria-label={t("homeLabel")}>
            <LogoMark className="h-10 w-10" priority />
            <span className="font-serif text-2xl font-semibold tracking-wide text-white">Vivah Sandesh</span>
          </Link>
          <NavLinks />
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <WhatsAppButton page="other" location="header" className="!px-4 !py-2 text-sm">
                {t("chat")}
              </WhatsAppButton>
            </div>
            <MobileNav />
          </div>
        </nav>
      </Container>
    </header>
  );
}
